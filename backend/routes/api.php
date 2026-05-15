<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Validator;

/*
| Minimal /api/v1 routes so the Next app can load data when DB tables exist.
| If migrations were never applied, endpoints return empty data or 503 with message.
*/

Route::prefix('v1')->group(function () {
    Route::get('/gallery', function () {
        if (! Schema::hasTable('gallery_items')) {
            return response()->json(['data' => []]);
        }
        try {
            $data = DB::table('gallery_items')
                ->orderBy('id')
                ->get(['id', 'title', 'description', 'image_url', 'category', 'created_at', 'updated_at']);

            return response()->json(['data' => $data]);
        } catch (\Throwable $e) {
            return response()->json(['message' => $e->getMessage(), 'data' => []], 503);
        }
    });

    Route::get('/services', function () {
        if (! Schema::hasTable('services')) {
            return response()->json(['data' => []]);
        }
        try {
            $cols = Schema::getColumnListing('services');

            $priceSource = null;
            foreach (['price_estimate', 'estimated_price', 'base_price', 'price'] as $candidate) {
                if (in_array($candidate, $cols, true)) {
                    $priceSource = $candidate;
                    break;
                }
            }

            // Use explicit "SELECT *" (never list price_estimate in SQL) so older DB schemas
            // without that column still work; also avoids stale OPcache serving an old closure.
            $grammar = Schema::getConnection()->getQueryGrammar();
            $tableSql = $grammar->wrapTable('services');
            $sql = "SELECT * FROM {$tableSql}";
            $bindings = [];
            if (in_array('is_active', $cols, true)) {
                $sql .= " WHERE {$grammar->wrap('is_active')} = ?";
                $bindings[] = true;
            }
            $sql .= " ORDER BY {$grammar->wrap('id')} ASC";

            $stmtRows = DB::select($sql, $bindings);

            $data = collect($stmtRows)->map(static function ($row) use ($cols, $priceSource) {
                $a = (array) $row;

                $price = null;
                if (in_array('price_estimate', $cols, true)) {
                    $price = $a['price_estimate'] ?? null;
                } elseif ($priceSource !== null) {
                    $v = $a[$priceSource] ?? null;
                    $price = $v === null ? null : (is_scalar($v) ? (string) $v : null);
                }

                $category = 'General';
                if (in_array('category', $cols, true) && isset($a['category']) && $a['category'] !== '') {
                    $category = (string) $a['category'];
                } elseif (in_array('type', $cols, true) && isset($a['type']) && $a['type'] !== '') {
                    $category = (string) $a['type'];
                }

                return [
                    'id' => (int) ($a['id'] ?? 0),
                    'title' => (string) ($a['title'] ?? ''),
                    'description' => array_key_exists('description', $a) ? $a['description'] : null,
                    'price_estimate' => $price,
                    'category' => $category,
                    'is_active' => in_array('is_active', $cols, true) ? (bool) ($a['is_active'] ?? false) : true,
                    'created_at' => $a['created_at'] ?? null,
                    'updated_at' => $a['updated_at'] ?? null,
                ];
            });

            return response()->json(['data' => $data->values()]);
        } catch (\Throwable $e) {
            return response()->json(['message' => $e->getMessage(), 'data' => []], 503);
        }
    });

    Route::get('/faqs', function () {
        try {
            $table = null;
            if (Schema::hasTable('faqs')) {
                $table = 'faqs';
            } elseif (Schema::hasTable('faq_items')) {
                $table = 'faq_items';
            }
            if ($table === null) {
                return response()->json(['data' => []]);
            }

            $data = DB::table($table)->orderBy('sort_order')->orderBy('id')->get();

            return response()->json(['data' => $data]);
        } catch (\Throwable $e) {
            return response()->json(['message' => $e->getMessage(), 'data' => []], 503);
        }
    });

    Route::post('/bookings', function (Request $request) {
        if (! Schema::hasTable('bookings')) {
            return response()->json([
                'message' => 'Bookings table is missing. Run database migrations (php artisan migrate).',
            ], 503);
        }

        $validator = Validator::make($request->all(), [
            'customer_name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'phone' => ['nullable', 'string', 'max:40'],
            'device_model' => ['nullable', 'string', 'max:120'],
            'device_brand' => ['nullable', 'string', 'max:120'],
            'issue_description' => ['required', 'string', 'max:5000'],
            'preferred_date' => ['nullable', 'date', 'after_or_equal:today'],
            'preferred_time_slot' => ['nullable', 'string', 'max:40'],
            'service_id' => ['nullable', 'integer', 'exists:services,id'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed.',
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();
        $now = now();

        $nullIfEmpty = static function ($v): ?string {
            if ($v === null) {
                return null;
            }
            $t = trim((string) $v);

            return $t !== '' ? $t : null;
        };

        $cols = Schema::getColumnListing('bookings');
        $hasCol = static function (array $candidates) use ($cols): ?string {
            foreach ($cols as $c) {
                foreach ($candidates as $want) {
                    if (strcasecmp((string) $c, $want) === 0) {
                        return (string) $c;
                    }
                }
            }

            return null;
        };

        try {
            $insert = [];

            $sid = $hasCol(['service_id']);
            if ($sid !== null) {
                $insert[$sid] = $data['service_id'] ?? null;
            }

            $cn = $hasCol(['customer_name', 'name', 'full_name']);
            if ($cn === null) {
                return response()->json([
                    'message' => 'Bookings table is missing a name column (e.g. customer_name). Run: php artisan migrate',
                ], 503);
            }
            $insert[$cn] = $data['customer_name'];

            $em = $hasCol(['email', 'customer_email', 'contact_email']);
            if ($em !== null) {
                $insert[$em] = $data['email'];
            } else {
                return response()->json([
                    'message' => 'Database bookings table has no email column. Run: php artisan migrate',
                ], 503);
            }

            $ph = $hasCol(['customer_phone', 'phone', 'phone_number', 'mobile']);
            if ($ph !== null) {
                $v = $nullIfEmpty($data['phone'] ?? null);
                if ($v === null && strcasecmp($ph, 'customer_phone') === 0) {
                    $v = 'Not provided';
                }
                $insert[$ph] = $v;
            }

            $dm = $hasCol(['device_model', 'device', 'model']);
            if ($dm !== null) {
                $insert[$dm] = $nullIfEmpty($data['device_model'] ?? null);
            }

            $db = $hasCol(['device_brand', 'brand', 'manufacturer', 'make']);
            if ($db !== null) {
                $v = $nullIfEmpty($data['device_brand'] ?? null);
                $insert[$db] = $v ?? 'Not specified';
            }

            $issue = $hasCol(['issue_description', 'description', 'notes', 'message', 'details']);
            if ($issue === null) {
                return response()->json([
                    'message' => 'Bookings table is missing a description column (e.g. issue_description). Run: php artisan migrate',
                ], 503);
            }
            $insert[$issue] = $data['issue_description'];

            $pd = $hasCol(['preferred_date', 'requested_date', 'appointment_date']);
            if ($pd !== null) {
                $insert[$pd] = $data['preferred_date'] ?? null;
            }

            $pts = $hasCol(['preferred_time_slot', 'time_slot', 'slot']);
            if ($pts !== null) {
                $insert[$pts] = $nullIfEmpty($data['preferred_time_slot'] ?? null);
            }

            $st = $hasCol(['status', 'state']);
            if ($st !== null) {
                $insert[$st] = 'pending';
            }

            $ca = $hasCol(['created_at']);
            if ($ca !== null) {
                $insert[$ca] = $now;
            }
            $ua = $hasCol(['updated_at']);
            if ($ua !== null) {
                $insert[$ua] = $now;
            }

            $id = DB::table('bookings')->insertGetId($insert);

            $row = DB::table('bookings')->where('id', $id)->first();
            $out = $row ? (array) $row : [];
            if (! isset($out['email'])) {
                foreach (['customer_email', 'contact_email'] as $alt) {
                    if (isset($out[$alt])) {
                        $out['email'] = $out[$alt];
                        break;
                    }
                }
            }
            if (! isset($out['customer_name'])) {
                foreach (['name', 'full_name'] as $alt) {
                    if (isset($out[$alt])) {
                        $out['customer_name'] = $out[$alt];
                        break;
                    }
                }
            }
            if (! isset($out['phone'])) {
                foreach (['customer_phone', 'phone_number', 'mobile'] as $alt) {
                    if (isset($out[$alt])) {
                        $out['phone'] = $out[$alt];
                        break;
                    }
                }
            }

            return response()->json([
                'message' => 'Booking received. We will contact you by email.',
                'booking' => (object) $out,
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], 503);
        }
    });
});

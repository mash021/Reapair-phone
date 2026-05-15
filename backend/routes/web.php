<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'Laravel API. Public JSON is under /api/v1. Next.js UI: http://localhost:3000',
    ]);
});

<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CounterRequest;
use App\Http\Resources\CounterResource;
use App\Models\Counter;
use Illuminate\Http\JsonResponse;

class CounterController extends Controller
{
    public function index(): JsonResponse
    {
        $counters = Counter::ordered()->get();
        return response()->json(['data' => CounterResource::collection($counters)]);
    }

    public function store(CounterRequest $request): JsonResponse
    {
        $counter = Counter::create($request->validated());
        return response()->json(['data' => new CounterResource($counter), 'message' => 'Counter created.'], 201);
    }

    public function update(CounterRequest $request, int $id): JsonResponse
    {
        $counter = Counter::findOrFail($id);
        $counter->update($request->validated());
        return response()->json(['data' => new CounterResource($counter), 'message' => 'Counter updated.']);
    }

    public function destroy(int $id): JsonResponse
    {
        $counter = Counter::findOrFail($id);
        $counter->delete();
        return response()->json(['message' => 'Counter deleted.']);
    }
}

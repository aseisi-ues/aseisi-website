<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\EventRequest;
use App\Http\Resources\EventResource;
use App\Models\Event;
use Illuminate\Http\JsonResponse;

class EventController extends Controller
{
    public function index(): JsonResponse
    {
        $events = Event::ordered()->get();
        return response()->json(['data' => EventResource::collection($events)]);
    }

    public function store(EventRequest $request): JsonResponse
    {
        $event = Event::create($request->validated());
        return response()->json(['data' => new EventResource($event), 'message' => 'Event created.'], 201);
    }

    public function update(EventRequest $request, int $id): JsonResponse
    {
        $event = Event::findOrFail($id);
        $event->update($request->validated());
        return response()->json(['data' => new EventResource($event), 'message' => 'Event updated.']);
    }

    public function destroy(int $id): JsonResponse
    {
        $event = Event::findOrFail($id);
        $event->delete();
        return response()->json(['message' => 'Event deleted.']);
    }
}

<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\CommitteeResource;
use App\Http\Resources\CounterResource;
use App\Http\Resources\EventResource;
use App\Http\Resources\GalleryResource;
use App\Http\Resources\NewsResource;
use App\Http\Resources\TeamMemberResource;
use App\Models\Committee;
use App\Models\Counter;
use App\Models\Event;
use App\Models\Gallery;
use App\Models\News;
use App\Models\TeamMember;
use Illuminate\Http\JsonResponse;

class PublicController extends Controller
{
    public function counters(): JsonResponse
    {
        $counters = Counter::ordered()->get();
        return response()->json(['data' => CounterResource::collection($counters)]);
    }

    public function events(): JsonResponse
    {
        $events = Event::visible()->ordered()->get();
        return response()->json(['data' => EventResource::collection($events)]);
    }

    public function team(): JsonResponse
    {
        $members = TeamMember::visible()->ordered()->get();
        return response()->json(['data' => TeamMemberResource::collection($members)]);
    }

    public function committees(): JsonResponse
    {
        $committees = Committee::visible()->ordered()->with(['permissions'])->get();
        return response()->json(['data' => CommitteeResource::collection($committees)]);
    }

    public function news(): JsonResponse
    {
        $news = News::visible()->ordered()->get();
        return response()->json(['data' => NewsResource::collection($news)]);
    }

    public function gallery(): JsonResponse
    {
        $gallery = Gallery::visible()->ordered()->get();
        return response()->json(['data' => GalleryResource::collection($gallery)]);
    }
}

<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\NewsRequest;
use App\Http\Resources\NewsResource;
use App\Models\News;
use Illuminate\Http\JsonResponse;

class NewsController extends Controller
{
    public function index(): JsonResponse
    {
        $news = News::ordered()->get();
        return response()->json(['data' => NewsResource::collection($news)]);
    }

    public function store(NewsRequest $request): JsonResponse
    {
        $news = News::create($request->validated());
        return response()->json(['data' => new NewsResource($news), 'message' => 'News created.'], 201);
    }

    public function update(NewsRequest $request, int $id): JsonResponse
    {
        $news = News::findOrFail($id);
        $news->update($request->validated());
        return response()->json(['data' => new NewsResource($news), 'message' => 'News updated.']);
    }

    public function destroy(int $id): JsonResponse
    {
        $news = News::findOrFail($id);
        $news->delete();
        return response()->json(['message' => 'News deleted.']);
    }
}

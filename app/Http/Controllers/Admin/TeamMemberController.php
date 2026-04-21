<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\TeamMemberRequest;
use App\Http\Resources\TeamMemberResource;
use App\Models\TeamMember;
use Illuminate\Http\JsonResponse;

class TeamMemberController extends Controller
{
    public function index(): JsonResponse
    {
        $members = TeamMember::ordered()->get();
        return response()->json(['data' => TeamMemberResource::collection($members)]);
    }

    public function store(TeamMemberRequest $request): JsonResponse
    {
        $member = TeamMember::create($request->validated());
        return response()->json(['data' => new TeamMemberResource($member), 'message' => 'Team member created.'], 201);
    }

    public function update(TeamMemberRequest $request, int $id): JsonResponse
    {
        $member = TeamMember::findOrFail($id);
        $member->update($request->validated());
        return response()->json(['data' => new TeamMemberResource($member), 'message' => 'Team member updated.']);
    }

    public function destroy(int $id): JsonResponse
    {
        $member = TeamMember::findOrFail($id);
        $member->delete();
        return response()->json(['message' => 'Team member deleted.']);
    }
}

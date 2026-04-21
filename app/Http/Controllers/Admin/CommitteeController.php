<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CommitteeRequest;
use App\Http\Resources\CommitteeResource;
use App\Models\Committee;
use App\Models\CommitteeUser;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CommitteeController extends Controller
{
    public function index(): JsonResponse
    {
        $committees = Committee::with(['permissions'])->ordered()->get();
        return response()->json(['data' => CommitteeResource::collection($committees)]);
    }

    public function store(CommitteeRequest $request): JsonResponse
    {
        $committee = Committee::create($request->validated());
        return response()->json(['data' => new CommitteeResource($committee), 'message' => 'Committee created.'], 201);
    }

    public function update(CommitteeRequest $request, int $id): JsonResponse
    {
        $committee = Committee::findOrFail($id);
        $committee->update($request->validated());
        return response()->json(['data' => new CommitteeResource($committee->load('permissions')), 'message' => 'Committee updated.']);
    }

    public function destroy(int $id): JsonResponse
    {
        $committee = Committee::findOrFail($id);
        $committee->delete();
        return response()->json(['message' => 'Committee deleted.']);
    }

    public function members(int $id): JsonResponse
    {
        $committee = Committee::with('users')->findOrFail($id);
        return response()->json(['data' => new CommitteeResource($committee)]);
    }

    public function addMember(Request $request, int $id): JsonResponse
    {
        $request->validate([
            'user_id' => ['required', 'integer', 'exists:users,id'],
            'role' => ['nullable', 'string', 'max:100'],
        ]);

        $committee = Committee::findOrFail($id);

        DB::transaction(function () use ($committee, $request) {
            $committee->users()->syncWithoutDetaching([
                $request->integer('user_id') => ['role' => $request->input('role', 'member')],
            ]);

            $committee->increment('member_count');
        });

        return response()->json(['message' => 'Member added to committee.'], 201);
    }

    public function removeMember(int $pivotId): JsonResponse
    {
        $pivot = CommitteeUser::findOrFail($pivotId);

        DB::transaction(function () use ($pivot) {
            $committee = Committee::find($pivot->committee_id);
            $pivot->delete();

            if ($committee && $committee->member_count > 0) {
                $committee->decrement('member_count');
            }
        });

        return response()->json(['message' => 'Member removed from committee.']);
    }
}

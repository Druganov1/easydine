<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Spatie\Permission\Models\Role;
class RemoveRoleFromUser extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'role:remove {userId} {roleName}';
    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Remove a role from a user by their ID';
    /**
     * Execute the console command.
     */
    public function handle()
    {
        $userId = $this->argument('userId');
        $roleName = $this->argument('roleName');

        // Find the user by ID
        $user = User::find($userId);

        if (!$user) {
            $this->error("User with ID {$userId} not found.");
            return Command::FAILURE;
        }

        // Check if the role exists
        $role = Role::where('name', $roleName)->first();

        if (!$role) {
            $this->error("Role '{$roleName}' does not exist.");
            return Command::FAILURE;
        }

        // Remove the role from the user
        $user->removeRole($roleName);
        $this->info("Role '{$roleName}' has been removed from user with ID {$userId}.");

        return Command::SUCCESS;
    }

}

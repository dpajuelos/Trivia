<?php

namespace App\Console\Commands;

use App\Models\TriviaSession;
use Carbon\Carbon;
use Illuminate\Console\Command;

class CleanOldSessions extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'trivia:clean-sessions {--days=7 : Días de antigüedad para limpiar sesiones}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Limpia sesiones de trivia antiguas que no han sido finalizadas';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $days = $this->option('days');
        $cutoffDate = Carbon::now()->subDays($days);

        $oldSessions = TriviaSession::where('estado', 'en curso')
            ->where('created_at', '<', $cutoffDate)
            ->get();

        if ($oldSessions->isEmpty()) {
            $this->info('No hay sesiones antiguas para limpiar.');
            return 0;
        }

        $this->info("Encontradas {$oldSessions->count()} sesiones antiguas.");

        if ($this->confirm('¿Deseas marcar estas sesiones como finalizadas?')) {
            foreach ($oldSessions as $session) {
                $session->update(['estado' => 'finalizada']);
            }

            $this->info("Se marcaron {$oldSessions->count()} sesiones como finalizadas.");
        } else {
            $this->info('Operación cancelada.');
        }

        return 0;
    }
}

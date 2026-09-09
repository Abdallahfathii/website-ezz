<div class="flex items-center justify-center min-h-screen">
    <div class="w-full max-w-md space-y-8">
        <div class="text-center">
            <img
                src="{{ asset('ezz.jpg') }}"
                alt="Ezz Agency"
                class="mx-auto h-[100px] w-[100px] rounded-full object-cover shadow-2xl border-4 border-amber-500"
            />
            <h1 class="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                {{ config('app.name', 'Ezz Agency') }}
            </h1>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <form wire:submit="authenticate">
                {{ $this->form }}

                <div class="mt-6">
                    <x-filament::button
                        type="submit"
                        class="w-full justify-center"
                        size="lg"
                    >
                        Sign in
                    </x-filament::button>
                </div>
            </form>
        </div>
    </div>
</div>

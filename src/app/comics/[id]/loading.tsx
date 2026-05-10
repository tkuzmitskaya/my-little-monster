export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#4431bd] to-[#2a1b3d] px-4 py-8 sm:py-12">
      <main className="mx-auto max-w-4xl">
        <div className="flex items-center justify-center py-12">
          <div className="size-16 animate-spin rounded-full border-4 border-white border-t-transparent" />
        </div>
      </main>
    </div>
  );
}

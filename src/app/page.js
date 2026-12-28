export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10 p-6">
      {/* English */}
      <section className="text-center space-y-3">
        <p className="text-sm text-neutral-500">
          Montserrat
        </p>

        <h1 className="text-4xl font-bold">
          Hello, I'm Justin.
        </h1>

        <p className="text-lg font-medium">
          Software Developer
        </p>

        <p className="text-sm text-neutral-500">
          Welcome to my personal portfolio.
        </p>
      </section>

      {/* Myanmar */}
      <section lang="my" className="font-mm text-center space-y-3">
        <p className="text-sm text-neutral-500">
          Noto Sans Myanmar
        </p>

        <h1 className="text-4xl font-bold leading-relaxed">
          မင်္ဂလာပါ။
        </h1>

        <p className="text-lg font-medium">
          ကျွန်တော်က ဆော့ဖ်ဝဲဖန်တီးသူတစ်ယောက်ပါ။
        </p>

        <p className="text-sm text-neutral-500">
          ကျွန်တော့်ရဲ့ Portfolio မှ ကြိုဆိုပါတယ်။
        </p>
      </section>
    </main>
  );
}
import Link from "next/link";

export const metadata = {
    title: "Jade OP: Pickleball open-play queue app · Enzo Antonio",
    description: "A phone-first app that runs pickleball open play: a fair rotation queue, automatic court filling and results. Built with Expo and Supabase. In progress.",
};

export default function JadeOPProject() {
    return (
        <main className="mx-auto max-w-3xl px-6 py-20">
            <p className="text-sm font-medium text-green-700">Project · In progress</p>
            <h1 className="mt-2 text-4xl font-bold">Jade OP</h1>
            <p className="mt-4 text-lg text-gray-600">
                A phone-first app that runs pickleball open play. A host starts a session, players
                join the queue, the app fills the courts in order, and results are recorded as games
                finish. Built for small venues that run open play on Messenger and a paddle stack today.
            </p>

            <p className="mt-6 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <strong>Status:</strong> under active development. A production Android build is in
                Google Play internal testing, and a closed test is being set up. It has not been used by
                real players yet. This page will become a full case study after live sessions at a local venue.
            </p>

            <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
                <dt className="font-semibold">Role</dt>
                <dd className="text-gray-700">Sole developer: product design, mobile app, backend</dd>

                <dt className="font-semibold">Mobile</dt>
                <dd className="text-gray-700">React Native, Expo (Android first)</dd>

                <dt className="font-semibold">Backend</dt>
                <dd className="text-gray-700">Supabase (PostgreSQL, Auth), hosted in Singapore</dd>

                <dt className="font-semibold">Built so far</dt>
                <dd className="text-gray-700">
                    Hosting a session, rotation queue, walk-in players, automatic court filling,
                    winner recording, standings and game history
                </dd>

                <dt className="font-semibold">Next</dt>
                <dd className="text-gray-700">Closed test on Google Play, admin dashboard, Google sign-in, venues, push notifications</dd>
            </dl>

            <section className="mt-14 border-t border-gray-200 pt-6 text-sm text-gray-600">
                <p className="font-medium text-gray-900">Jade OP app policies</p>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                    <Link href="/jadeop/privacy" className="underline hover:text-black">Privacy Policy</Link>
                    <Link href="/jadeop/terms" className="underline hover:text-black">Terms of Use</Link>
                    <Link href="/jadeop/delete-account" className="underline hover:text-black">Delete your account</Link>
                </div>
            </section>
        </main>
    );
}
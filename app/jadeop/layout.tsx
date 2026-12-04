export default function JadeOPPolicyLayout({ children }: { children: React.ReactNode }) {
    return (
        <main className="prose prose-gray mx-auto max-w-3xl px-6 py-20">
            {children}
            <hr />
            <p className="text-sm">
                <a href="/jadeop/privacy">Privacy Policy</a> ·{" "}
                <a href="/jadeop/terms">Terms of Use</a> ·{" "}
                <a href="/jadeop/delete-account">Delete your account</a>
            </p>
        </main>
    );
}
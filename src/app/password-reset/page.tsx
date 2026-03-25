'use client';

// import { useRouter } from 'next/router';

export default function DashboardPage() {
    return (
        <div>
            <h1>Reset your password</h1>
            <input></input>
            <button>Reset password</button>
            <button>Back to sign in</button>

            Green:you will receive reset instructions [email address] if account associated with this email exists

            {/* <button onClick={() => {
                const router = useRouter();
                router.push('/login');
            }}>
                Log out
            </button> */}
        </div>
    );
}

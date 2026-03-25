export default function VerifyEmailPage() {
    return (
        <div>
            <h1>Verify Your Email</h1>
            We’ve sent a 6-character verification code to youremail@mail.com. The code expires soon.
            Code is incorrect
            Resend verification email?
            Too many attempts
            <form>
                <label>
                    Code
                    <input type='number' />
                </label>
                <button type='submit'>Submit</button>
            </form>
        </div>
    );
}

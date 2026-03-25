export default function SignupPage() {
    return (
        <div>
            <h1>Sign up</h1>
            Required field ‘Name’

            Password rules:
            Use 8 or more characters with a mix of letters, numbers & symbols

            By creating an account you accept our link:Terms of Service

            Already have an account? Link:sign in
            <form>
                <label>
                    Email
                    <input type='email' />
                </label>
                <label>
                    Name
                    <input type='text' />
                </label>
                <label>
                    Password
                    <input type='password' />
                </label>
                <button type='submit'>Sign up</button>
            </form>
        </div>
    );
}

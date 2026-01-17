<script lang="ts">
import { registerUser } from '$lib/api/auth';

let email = '';
let password = '';

async function submit() {
    const res = await registerUser(email, password);
    console.log('REGISTER RESPONSE: ', res);
}
</script>

<h1>Register</h1>

<form on:submit|preventDefault={submit}>
<input placeholder="Email" bind:value={email} />
<br /> <br />
<input type="password" placeholder="Password" bind:value={password} />
<br /><br />
<button>Create Account</button>
</form>

<script lang="ts">
import { loginUser } from '$lib/api/auth';
import { goto } from '$app/navigation';

	let email = '';
	let password = '';
	let error = '';

	async function submit() {
		error = '';
		const res = await loginUser(email, password);

		if(res.success) {
			localStorage.setItem('token', res.token);
			goto('/dashboard');
		} else {
			error =  res.message;
		}
	}
</script>

<h1>Login</h1>

<form on:submit|preventDefault={submit}>
	<input placeholder="Email" bind:value={email} />
	<br /><br />
	<input type="password" placeholder="Password" bind:value={password} />
	<br /><br />
	<button type="submit">Login</button>
</form>

{#if error}
<p style="color: red">{error}</p>
{/if}

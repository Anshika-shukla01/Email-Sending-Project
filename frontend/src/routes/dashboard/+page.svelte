<script lang="ts">
	import { onMount } from 'svelte';
	import { sendEmail } from '$lib/api/email';
	import { goto} from '$app/navigation';

	let subject = '';
	let message = '';
	let loading = false;
	let previewUrl = '';
	let error = '';

	onMount(() => {
		const token = localStorage.getItem('token');
		if (!token) {
			goto('/login');
		}
	});

	async function submit() {
		error = '';
		previewUrl = '';
		loading = true;

		try {
			const res = await sendEmail(subject, message);

			if (res.success) {
				previewUrl = res.preview;
				subject = '';
				message = '';
			} else {
				error = res.message;
			}
		} catch (e) {
			error = 'Failed to send email';
		} finally {
			loading = false;
		}
	}

	function logout() {
		localStorage.removeItem('token');
		goto('/login');
	}
</script>

<h1>Dashboard</h1>
<p>Send a test email using Ethereal</p>

<form on:submit|preventDefault={submit}>
	<input
		placeholder="Subject"
		bind:value={subject}
		required
	/>

	<br /><br />

	<textarea
		placeholder="Message"
		bind:value={message}
		rows="6"
		required
	/>

	<br /><br />

	<button type="submit" disabled={loading}>
		{loading ? 'Sending...' : 'Send Email'}
	</button>
</form>

{#if error}
	<p style="color: red">{error}</p>
{/if}

{#if previewUrl}
	<p style="color: green">
		Email sent!
		<a href={previewUrl} target="_blank">Preview Email</a>
	</p>
{/if}

<br />
<button on:click={() => goto('/emails')}>
	View Sent Emails
</button>

<br />
<button on:click={logout}>Logout</button>

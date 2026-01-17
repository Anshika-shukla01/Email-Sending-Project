<script lang="ts">
import { onMount } from 'svelte';
import { getSentEmails } from '$lib/api/email';

let emails: any[] = [];
let loading = true;

onMount(async () => {
    const res = await getSentEmails();
    if(res.success) {
        emails = res.emails;
    } 
    loading = false;
});
</script>

<h1>Sent Emails</h1>

{#if loading}
	<p>Loading...</p>
{:else if emails.length === 0}
	<p>No emails sent yet.</p>
{:else}
	<ul>
		{#each emails as email}
			<li>
				<strong>{email.subject}</strong><br />
				<small>{new Date(email.created_at).toLocaleString()}</small>
			</li>
		{/each}
	</ul>
{/if}
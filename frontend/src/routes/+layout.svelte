<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav style="padding: 1rem; border-bottom: 1px solid #ddd; ">
<a href="/">Home</a> 
<a href="/login">Login</a>
<a href="/register">Register</a>
</nav>

<main style="padding: 1rem;">
{@render children()}
</main>

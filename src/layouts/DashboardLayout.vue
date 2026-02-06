<script setup>


</script>


<template>


<div class="layout">

    <aside class="sidebar">
        <h2>Dashboard</h2>
        <RouterLink :to="{name:'dashboard-home'}">Home</RouterLink>
        <RouterLink :to="{name:'dashboard-users'}">Users</RouterLink>
        <RouterLink :to="{name:'dashboard-products'}">Products</RouterLink>
    </aside>
<main>
    <RouterView/>
</main>
</div>
</template>


<style scoped>
.layout{
    display: flex;
    height: 100vw;
    justify-content: space-around;
}

</style>
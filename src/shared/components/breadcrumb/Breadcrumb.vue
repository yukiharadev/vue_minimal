<template>
    <n-breadcrumb separator=">">
        <n-breadcrumb-item v-for="item in breadcrumbItems" :key="item.name">
            <n-icon v-if="item.icon">
                <component :is="item.icon" />
            </n-icon>
            <span v-if="item.isActive">{{ item.name }}</span>
            <router-link v-else :to="item.to">{{ item.name }}</router-link>
        </n-breadcrumb-item>
    </n-breadcrumb>
  </template>
  
<script setup lang="ts">
import type { Component } from 'vue';

defineProps<{
    breadcrumbItems: {
        name: string;
        icon: Component;
        to: string;
        isActive: boolean;
    }[];
}>();
</script>
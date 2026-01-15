<script setup>
defineProps({
  item: Object,
  small: {
    type: Boolean, default: false
  }
})
</script>

<template>
  <div class="item" :class="{ small: small }">
    <div>
      {{ item.id }}
    </div>
    <div>
      {{ item.name }}
    </div>
  </div>
</template>

<style scoped>
.item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #535bf2;
  width: 150px;
  height: 150px;
  cursor: pointer;
  &.small {
    width: 50px;
    height: 50px;
  }
}
</style>
<script setup>
import Item from "./components/ItemView.vue";
import {useSelectedItem} from "./composables/selected-item.js";
import {useUserItems} from "./composables/user-items.js";

const {items, selectItem, selectedItem} = useSelectedItem()
const {list, userItems, addItem, removeItem} = useUserItems()
</script>

<template>
  <div class="top-panel">
    <div class="user-items">
      <Item v-for="item in userItems" small :item="item" :key="item.id" @click="removeItem(item)"/>
    </div>
    <div>
      <Item :item="selectedItem"/>
    </div>
  </div>
  <div class="bottom-panel">
    <div class="container">
      <Item v-for="item in list" :item="item" :key="item.id" @click="addItem(item)"/>
    </div>
    <div class="container">
      <Item v-for="item in items" :item="item" :key="item.id" @click="selectItem(item)"/>
    </div>
  </div>
</template>

<style scoped>
.top-panel {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 3rem;
}

.bottom-panel {
  padding: 3rem;
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 1rem;

  & .container {
    border: #535bf2 solid 3px;
    padding: 1rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
}

.user-items {
  border: #535bf2 solid 3px;
  padding: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  width: 200px;
  height: 200px;
  font-size: 0.5rem;
}
</style>

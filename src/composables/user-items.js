import {ref} from "vue";

const list = [
    {id: 1, name: "Shoes 1"},
    {id: 2, name: "Shoes 2"},
    {id: 3, name: "Shoes 3"},
    {id: 4, name: "Shoes 4"},
    {id: 5, name: "T-shirt 1"},
    {id: 6, name: "T-shirt 2"},
    {id: 7, name: "T-shirt 3"},
    {id: 8, name: "T-shirt 4"}
];

// Намерено вынесено для глобального использования
const userItems = ref([])

export function useUserItems() {
    function addItem(item) {
        if (!userItems.value.find(i => i.id === item.id)) {
            userItems.value.push(item);
        }
    }

    function removeItem(item) {
        userItems.value = userItems.value.filter(i => i.id !== item.id)
    }

    return {
        userItems,
        list,
        addItem,
        removeItem,

    }
}
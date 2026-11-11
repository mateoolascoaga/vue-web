import { characters, type Character } from "@/paginae/simpsons/data";
import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useFavoritosStore = defineStore('favoritos', () => {

   const favoritos = ref<Character[]>([
    characters.find(char => char.id === 0)!, //abe simpsom
    characters.find(char => char.id === 4)!, //homer simpson
    characters.find(char => char.id === 6)!, //lisa simpson
    characters.find(char => char.id === 1)!,
    characters.find(char => char.id === 2)!
]);

    return {
     favoritos,
     totalFavoritos : computed(() => favoritos.value.length),
    }
})
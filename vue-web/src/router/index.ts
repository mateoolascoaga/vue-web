import { createRouter, createWebHashHistory } from "vue-router";
import Domus from "../paginae/domus/Domus.vue";
import Batman from "../paginae/batman/Batman.vue";
import Primus from "../paginae/simpsons/Primus.vue";
import Responsum from "../paginae/responsum/Responsum.vue";
import Layout from "@/paginae/simpsons/Layout.vue";
import Circa from "@/paginae/simpsons/Circa.vue";
import Collectione from "@/paginae/simpsons/Collectione.vue";
import Character from "@/paginae/simpsons/Character.vue";
import Canvas from "@/paginae/canvas/Canvas.vue";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: Domus
    },
    {
      path: "/canvas",
      name: "canvas",
      component: Canvas
    },
    {
      path: "/batman",
      name: "batman",
      component: Batman
    },
    {
      path: "/simpsons",
        children: [
        {
          path: "",
          name: "simpsons",
          component: Primus

        },
        {
          path: "about",
          component: Layout,
          children: [
            {
            path: "",
            name: "simpson-about",
            component: Circa,
              }
          ]

        },
        {
          path: "gallery",
          component: Layout,
          children: [
            {
            path: "",
            name: "simpson-gallery",
            component: Collectione,
              },
          {
            path: ":id",
            name: "simpson-detail",
            component: Character
          }

          ]

        }
      ],
    
    },
    {
      path: "/indecision",
      name: "indecision",
      component: Responsum
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})
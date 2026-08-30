<template>
  <div class="worlds">
    <div
      v-for="world in worlds"
      :key="world.id"
      :id="world.id"
      class="world"
      :style="getWorldStyle(world)"
      @click="zoomToWorld(world.id)"
    >
      <p>{{ world.title }}</p>
    </div>
  </div>
</template>

<script>
import { gsap } from "gsap";
import realestate from "../assets/realestate.jpg";
import plaza from "../assets/plaza.jpg";
import rolling from "../assets/rolling.jpg";
import fotoPablo from "../assets/FotoPablo.jpg";

export default {
  name: "Worlds",
  data() {
    return {
      worlds: [
        {
          id: "frontend-world",
          title: "Front-End Programming",
          content: "Explora mis proyectos interactivos y funcionales.",
          image: null,
          position: { top: "13%", left: "9%" },
        },
        {
          id: "realestate-world",
          title: "Real Estate",
          content: "Proyectos de propiedades y desarrollo inmobiliario.",
          image: realestate,
          position: { top: "10%", right: "17%" },
        },
        {
          id: "plaza-world",
          title: "Hostal Plaza de Armas",
          content: "Hostal ubicado en el corazón de la ciudad.",
          image: plaza,
          position: { bottom: "20%", left: "10%" },
        },
        {
          id: "rolling-world",
          title: "Rolling Hostel",
          content: "Un hostal móvil e innovador en la Patagonia.",
          image: rolling,
          position: { bottom: "20%", right: "10%" },
        },
        {
          id: "about-world",
          title: "Sobre mí",
          content: "Reseña personal con más detalles próximamente.",
          image: fotoPablo,
          position: { top: "50%", left: "50%" }, // Mundo central
        },
      ],
    };
  },
  methods: {
    zoomToWorld(worldId) {
      const element = document.getElementById(worldId);

      if (!element) {
        console.error(`Elemento con ID ${worldId} no encontrado.`);
        return;
      }

      gsap.to(".world", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          gsap.to(element, { scale: 2, duration: 1 });
          this.$router.push(`/world/${worldId}`);
        },
      });
    },
    getWorldStyle(world) {
      // Las posiciones viajan como variables CSS: sólo se aplican en pantallas
      // anchas, donde el diseño es de posición absoluta. En móvil manda el flex.
      const positionStyle = {
        "--world-top": world.position?.top || "auto",
        "--world-left": world.position?.left || "auto",
        "--world-right": world.position?.right || "auto",
        "--world-bottom": world.position?.bottom || "auto",
        "--world-transform":
          world.id === "about-world" ? "translate(-50%, -50%)" : "translate(0, 0)",
      };

      if (world.image) {
        return {
          ...positionStyle,
          backgroundImage: `url(${world.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        };
      }

      return {
        ...positionStyle,
        backgroundColor: "rgba(0, 204, 255, 0.7)",
      };
    },
  },
};
</script>

<style scoped>
/* Móvil primero: los mundos fluyen en una rejilla centrada que nunca se encima */
.worlds {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-content: center;
  gap: 18px;
  box-sizing: border-box;
  padding: 24px 16px;
  width: 100%;
  min-height: 100vh;
  min-height: 100dvh; /* evita el salto por la barra de direcciones del móvil */
}

.world {
  width: clamp(120px, 38vw, 150px);
  height: clamp(120px, 38vw, 150px);
  box-sizing: border-box;
  padding: 8px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s ease-in-out;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-family: "Poppins", sans-serif;
  font-size: clamp(12px, 3.2vw, 14px);
  font-weight: bold;
  color: white;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
  -webkit-tap-highlight-color: transparent;
}

.world p {
  margin: 0;
  z-index: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
}

/* En pantalla táctil no hay hover: la respuesta al toque es el hundido */
.world:active {
  transform: scale(0.95);
}

@media (hover: hover) {
  .world:hover {
    transform: scale(1.1);
  }
}

/* Escritorio: se recupera el diseño original en órbita */
@media (min-width: 768px) {
  .worlds {
    display: block;
    position: relative;
    height: 100vh;
    height: 100dvh;
    min-height: 0;
    padding: 0;
    overflow: hidden;
  }

  .world {
    position: absolute;
    top: var(--world-top);
    left: var(--world-left);
    right: var(--world-right);
    bottom: var(--world-bottom);
    transform: var(--world-transform);
    width: 150px;
    height: 150px;
    font-size: 14px;
  }

  .world:active {
    transform: var(--world-transform) scale(0.95);
  }
}

@media (min-width: 768px) and (hover: hover) {
  .world:hover {
    transform: var(--world-transform) scale(1.1);
  }
}
</style>

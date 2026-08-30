<template>
  <div class="about-me">
    <div class="about-photo">
      <img :src="foto" alt="Pablo Egaña" />
    </div>
    <div class="about-description">
      <h2>Sobre mí</h2>
      <p>
        Ingeniero Comercial de la Universidad de Chile, mención Administración,
        con amplia experiencia empresarial en gestión inmobiliaria, hotelería y
        turismo, y más de 130 proyectos individuales de inversión, creación y
        venta de productos. Alta capacidad analítica y ejecutiva, con
        experiencia en coordinación, planificación y control de gestión,
        desempeñando cargos en las áreas financiera, administrativa y comercial.
      </p>
    </div>
  </div>
</template>

<script>
import foto from "../assets/FotoPablo.jpg";

export default {
  name: "AboutMe",
  data() {
    return { foto };
  },
};
</script>

<style scoped>
.about-me {
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translate(-50%, 0);
  box-sizing: border-box;
  text-align: center;
  background: rgba(0, 0, 0, 0.8);
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.5);
  color: white;
  width: min(90%, 600px);
  max-height: 85vh;
  max-height: 85dvh;
  overflow-y: auto;
}

.about-photo img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  margin-bottom: 20px;
  object-fit: cover;
  border: 3px solid #00d4ff;
}

.about-description h2 {
  font-family: "Poppins", sans-serif;
  font-size: 24px;
  margin-bottom: 10px;
  color: #00d4ff;
}

.about-description p {
  font-family: "Poppins", sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: white;
}
</style>

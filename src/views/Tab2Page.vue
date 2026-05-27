<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Usuarios</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-card v-if="error" color="danger">
        <ion-card-content>
          {{ error }}
        </ion-card-content>
      </ion-card>

      <!-- LISTA DE USUARIOS -->
      <ion-list>

        <ion-item
          v-for="(usuario, id) in usuarios"
          :key="id"
        >

          <ion-label>

            <h2>
              {{ usuario.Nombre }} {{ usuario.Apellido }}
            </h2>

            <p>
              <strong>Email:</strong>
              {{ usuario.Email }}
            </p>

            <p>
              <strong>Carrera:</strong>
              {{ usuario.Carrera }}
            </p>

            <p>
              <strong>Semestre:</strong>
              {{ usuario.Semestre }}
            </p>

          </ion-label>

        </ion-item>

      </ion-list>

    </ion-content>

  </ion-page>
</template>

<script>

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/vue';

import {
  getDatabase,
  ref,
  onValue
} from 'firebase/database';

export default {

  components: {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel
  },

  data() {

    return {
      usuarios: {},
      error: null
    };

  },

  mounted() {

    const db = getDatabase();

    onValue(

      ref(db, 'usuarios'),

      (snapshot) => {

        this.usuarios = snapshot.val() || {};

        console.log(
          "Usuarios Firebase:",
          this.usuarios
        );

      },

      (err) => {

        this.error =
          'Error leyendo usuarios: ' + err.message;

      }

    );

  }

};

</script>

<style scoped>

ion-item {
  margin-bottom: 10px;
  border-radius: 10px;
}

h2 {
  font-weight: bold;
}

p {
  margin: 4px 0;
}

ion-content {
  --background: url('/fondo1.jpg') no-repeat center center / cover;
}

</style>
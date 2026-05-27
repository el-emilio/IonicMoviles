<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>Monitoreo de Claves</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-card v-if="error" color="danger">
        <ion-card-content>
          {{ error }}
        </ion-card-content>
      </ion-card>

      <ion-list>

        <ion-item
          v-for="(clave, id) in claves"
          :key="id"
        >
          <ion-label>
            <h2>{{ clave.Clave }}</h2>
            <p>Status: {{ clave.Status }}</p>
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
      claves: [],
      error: null
    };

  },

  mounted() {

    const db = getDatabase();

    onValue(

      ref(db, 'Claves'),

      (snapshot) => {

        const data = snapshot.val() || [];

        this.claves = data.filter(
          item => item !== null
        );

        console.log("Datos Firebase:", this.claves);

      },

      (err) => {

        this.error =
          'Error leyendo Claves: ' + err.message;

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

ion-content {
  --background: url('/fondo3.jpg') no-repeat center center / cover;
}

</style>
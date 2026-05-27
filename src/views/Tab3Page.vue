<template>
  <ion-page>

    <ion-header>
      <ion-toolbar>
        <ion-title>
          Administrar contraseñas
        </ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">

      <div class="centered-container">
        <ion-list class="centered-list">

          <ion-item>

            <ion-input
              label="Claves nuevas"
              type="number"
              min="1"
              max="5"
              :value="claves"
              @ionInput="
                claves = parseInt($event.target.value)
              "
            >
            </ion-input>

          </ion-item>

          <ion-item>

            <ion-button
              expand="block"
              @click="agregarClaves()"
            >
              Agregar Claves
            </ion-button>

          </ion-item>

        </ion-list>
      </div>

      <ion-alert

        :is-open="alerta"

        :backdropDismiss="true"

        :header="titulo"

        :sub-header="subtitulo"

        :message="mensaje"

        :buttons="alertButtons"

        @didDismiss="alerta = false"

      >
      </ion-alert>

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
  IonList,
  IonItem,
  IonInput,
  IonButton,
  IonAlert

} from '@ionic/vue';

import {
  defineComponent
} from "vue";

import {

  getDatabase,
  ref,
  get,
  set

} from "firebase/database";

export default defineComponent({

  components: {

    IonList,
    IonItem,
    IonInput,
    IonButton,
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonAlert

  },

  data() {

    return {

      claves: 1,

      titulo: "",
      subtitulo: "",
      mensaje: "",
      alerta: false

    };

  },

  setup() {

    const alertButtons = ['Continuar'];

    return {
      alertButtons
    };

  },

  methods: {

    async agregarClaves() {

      const db = getDatabase();

      if (
        this.claves > 5 ||
        this.claves < 1 ||
        isNaN(this.claves)
      ) {

        this.titulo =
          "Cantidad inválida";

        this.subtitulo =
          "Máximo permitido";

        this.mensaje =
          "Puedes agregar máximo 5 claves";

        this.alerta = true;

        return;

      }

      try {

        const clavesRef =
          ref(db, "Claves");

        const snapshot =
          await get(clavesRef);

        let data =
          snapshot.val() || [];

        if (!Array.isArray(data)) {

          data =
            Object.values(data);

        }

        let ultimoNumero = 0;

        data.forEach(clave => {

          if (clave && clave.Clave) {

            const match =
              clave.Clave.match(/Clave(\d+)/);

            if (match) {

              const numero =
                parseInt(match[1]);

              if (numero > ultimoNumero) {

                ultimoNumero = numero;

              }

            }

          }

        });

        for (
          let i = 0;
          i < this.claves;
          i++
        ) {

          data.push({

            Clave:
              "Clave" +
              (ultimoNumero + i + 1),

            Status:
              "Qr sin Generar",

            Usuario: "",

            Latitud: "",

            Longitud: ""

          });

        }

        await set(
          clavesRef,
          data
        );

        this.titulo =
          "Claves agregadas";

        this.subtitulo =
          "Proceso completado";

        this.mensaje =
          "Se agregaron " +
          this.claves +
          " claves correctamente";

        this.alerta = true;

      }

      catch (error) {

        console.log(error);

        this.titulo =
          "Error";

        this.subtitulo =
          "No se pudieron agregar";

        this.mensaje =
          error.message;

        this.alerta = true;

      }

    }

  }

});

</script>

<style scoped>

.centered-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
}

.centered-list {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
}

ion-item {
  margin-bottom: 12px;
}

ion-content {
  --background: url('/fondo2.jpg') no-repeat center center / cover;
}

</style>
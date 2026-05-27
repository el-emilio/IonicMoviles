<template>

  <ion-page>

    <ion-content
      class="ion-padding login-content"
    >

      <div class="login-box">

        <h1>Iniciar Sesión</h1>

        <ion-item>

          <ion-input

            v-model="correo"

            label="Correo"

            type="email"

            placeholder="correo@ejemplo.com"

          >
          </ion-input>

        </ion-item>

        <ion-item>

          <ion-input

            v-model="password"

            label="Contraseña"

            type="password"

            placeholder="********"

          >
          </ion-input>

        </ion-item>

        <ion-button

          expand="block"

          @click="login"

        >

        Iniciar Sesion

        </ion-button>

        <p
          v-if="error"
          class="error"
        >
          {{ error }}
        </p>

      </div>

    </ion-content>

  </ion-page>

</template>

<script>

import {

  IonPage,
  IonContent,
  IonItem,
  IonInput,
  IonButton

} from '@ionic/vue';

import {

  getAuth,
  signInWithEmailAndPassword

} from 'firebase/auth';

export default {

  components: {

    IonPage,
    IonContent,
    IonItem,
    IonInput,
    IonButton

  },

  data() {

    return {

      correo: '',

      password: '',

      error: ''

    };

  },

  methods: {

    async login() {

      this.error = '';

      try {

        const auth = getAuth();

        await signInWithEmailAndPassword(

          auth,

          this.correo,

          this.password

        );

        this.$router.push(
          '/tabs/tab1'
        );

      }

      catch (err) {

        console.log(err);

        this.error =
          'Correo o contraseña incorrectos';

      }

    }

  }

};

</script>

<style scoped>

.login-content {

  --background: url('/fondo4.jpg') no-repeat center center / cover;

  display: flex;

  justify-content: center;

  align-items: center;

}

.login-box {

  position: absolute;

  top: 50%;

  left: 50%;

  transform: translate(-50%, -50%);

  width: 90%;

  max-width: 400px;

  padding: 25px;

  border-radius: 20px;

  background: #1e1e1e;

  box-shadow: 0 0 20px rgba(0,0,0,0.4);

}

h1 {

  text-align: center;

  margin-bottom: 30px;

  color: white;

}

ion-item {

  margin-bottom: 20px;

  border-radius: 12px;

}

ion-button {

  margin-top: 10px;

}
  

.error {

  color: #ff6b6b;

  text-align: center;

  margin-top: 15px;

}

</style>
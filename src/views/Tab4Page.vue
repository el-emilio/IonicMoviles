<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>UBICACIÓN DE CLAVES USADAS</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div ref="mapContainer" class="mapa"></div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  onIonViewDidEnter
} from '@ionic/vue';

import { ref, onUnmounted } from 'vue';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import { getDatabase, ref as dbRef, onValue } from 'firebase/database';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const mapContainer = ref(null);

let mapa = null;
let markers = [];
let unsubscribeFirebase = null;

const actualizarPines = (claves) => {
  console.log('Actualizando pines, mapa existe?', !!mapa);
  console.log('Claves a procesar:', claves);

  if (!mapa) {
    console.log('Mapa no inicializado aún');
    return;
  }

  markers.forEach(marker => marker.remove());
  markers = [];

  const clavesConCoordenadas = claves.filter(clave => {
    const lat = parseFloat(clave.Latitud);
    const lng = parseFloat(clave.Longitud);
    const tieneCoordenadas = !isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0;

    if (!tieneCoordenadas) {
      console.log('Coordenadas inválidas para:', clave.Clave, clave.Latitud, clave.Longitud);
    }
    return tieneCoordenadas;
  });

  console.log('Claves con coordenadas válidas:', clavesConCoordenadas.length);

  clavesConCoordenadas.forEach(clave => {
    const lat = parseFloat(clave.Latitud);
    const lng = parseFloat(clave.Longitud);

    console.log(`Agregando marker en: ${lat}, ${lng} para clave: ${clave.Clave}`);

    const marker = L.marker([lat, lng]).addTo(mapa);

    marker.bindPopup(`
      <div style="min-width: 150px;">
        <strong> Clave: ${clave.Clave}</strong><br>
        Usuario: ${clave.Usuario}<br>
        Status: ${clave.Status}<br>
        Lat: ${lat}<br>
        Lng: ${lng}
      </div>
    `);

    markers.push(marker);
  });

  if (markers.length > 0) {
    const group = L.featureGroup(markers);
    mapa.fitBounds(group.getBounds().pad(0.1));
  } else {
    console.log('No hay markers para mostrar');
  }
};

const cargarDatosFirebase = () => {
  const db = getDatabase();

  unsubscribeFirebase = onValue(
    dbRef(db, 'Claves'),
    (snapshot) => {
      const data = snapshot.val() || [];
      const claves = data.filter(item => item !== null);

      console.log('Datos recibidos de Firebase:', claves);

      if (mapa) {
        actualizarPines(claves);
      } else {
        console.log('Cargando..-');
        
        setTimeout(() => {
          if (mapa) actualizarPines(claves);
        }, 500);
      }
    },
    (error) => {
      console.error('Error leyendo Firebase:', error);
    }
  );
};

onIonViewDidEnter(() => {
  console.log('onIonViewDidEnter - Iniciando mapa');

  setTimeout(() => {
    if (mapa || !mapContainer.value) {
      console.log('Mapa ya existe o container no disponible');
      return;
    }

    console.log('Creando mapa...');

    mapa = L.map(mapContainer.value).setView([20.6736, -103.344], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(mapa);

    mapa.on('load', () => {
      console.log('Mapa cargado completamente');
    });

    setTimeout(() => {
      mapa.invalidateSize();
      console.log('invalidateSize ejecutado');

      cargarDatosFirebase();
    }, 500);

  }, 300);
});

onUnmounted(() => {
  console.log('Limpiando recursos');
  if (unsubscribeFirebase) {
    unsubscribeFirebase();
  }
  if (mapa) {
    mapa.remove();
    mapa = null;
  }
});
</script>

<style scoped>
ion-content {
  --padding-top: 0;
  --padding-bottom: 0;
}

.mapa {
  width: 100%;
  height: 100%;
  min-height: 100vh;
  background-color: #f0f0f0;
}
</style>
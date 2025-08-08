(() => {
(g=>{var h,a,k,p="The Google Maps JavaScript API",c="google",l="importLibrary",q="__ib__",m=document,b=window;b=b[c]||(b[c]={});var d=b.maps||(b.maps={}),r=new Set,e=new URLSearchParams,u=()=>h||(h=new Promise(async(f,n)=>{await (a=m.createElement("script"));e.set("libraries",[...r]+"");for(k in g)e.set(k.replace(/[A-Z]/g,t=>"_"+t[0].toLowerCase()),g[k]);e.set("callback",c+".maps."+q);a.src=`https://maps.${c}apis.com/maps/api/js?`+e;d[q]=f;a.onerror=()=>h=n(Error(p+" could not load."));a.nonce=m.querySelector("script[nonce]")?.nonce||"";m.head.append(a)}));d[l]?console.warn(p+" only loads once. Ignoring:",g):d[l]=(f,...n)=>r.add(f)&&u().then(()=>d[l](f,...n))})
    ({key: "AIzaSyC-asfkQBmJ2Y0s9KIlDfVXwxsfD4KyoOw", v: "weekly"});

let map;

async function initMap() {
    const { Map } = await google.maps.importLibrary("maps");
    const { Marker } = await google.maps.importLibrary("marker");
    const ubicacion = { lat: -12.086976223612211, lng: -77.00187649211513 }
    const ubicacion2 = { lat: -12.096976223612211, lng: -77.00187649211513 }
    const polygonCoords = [

        { lat: -12.04163486610991,lng:  -77.03421164901759 },
    
        { lat: -12.043675221637898,  lng: -77.02969013511695 },
    
        { lat: -12.043559048634844,  lng: -77.02714177504308 },
    
        { lat: -12.054588264248688, lng: -77.03031397333974  },

        { lat: -12.048617115326776,  lng: -77.03924619898277 }
    
    ];
    var polylineCoords = [ 
        { lat: -12.065182247792384, lng: -77.03360667304067 }, { lat: -12.063742935661613, lng: -77.03411028996666 }, { lat: -12.06446592530613, lng: -77.03917586890066 }, { lat: -12.060646009332247, lng: -77.0412528090468 } 
    ];
    
    map = new Map(document.getElementById("map"), {
        center: ubicacion,
        zoom: 18,
    });
    const marker = new Marker({
        position: ubicacion,
        map: map,
            icon: {
                path: 'M0-48c-9.8 0-17.7 7.9-17.7 17.7 0 15.6 12.7 28.3 28.3 28.3s28.3-12.7 28.3-28.3c0-9.8-7.9-17.7-17.7-17.7zm0 48c-29.1 0-52.8-23.7-52.8-52.8 0-29.1 23.7-52.8 52.8-52.8s52.8 23.7 52.8 52.8c0 29.1-23.7 52.8-52.8 52.8z', // Icono personalizado
                fillColor: '#FF0000', // Color de relleno
                fillOpacity: 1, // Opacidad de relleno
                strokeColor: '#000000', // Color del borde
                strokeOpacity: 1, // Opacidad del borde
                strokeWeight: 2 // Grosor del borde
            },

        title: "Ubicación",
    });
    marker.addListener('click', ({ domEvent, latLng }) => {
        const { target } = domEvent;
        alert("ISIL")
    });
    const circle = new google.maps.Circle({
        strokeColor: '#FF0000', // Color del borde
        strokeOpacity: 0.8, // Opacidad del borde
        strokeWeight: 2, // Grosor del borde
        fillColor: '#FF0000', // Color de relleno
        fillOpacity: 0.35, // Opacidad de relleno
        map, // El mapa donde se dibuja el círculo
        center: ubicacion, // Centro del círculo
        radius: 1000 // Radio del círculo en metros
        });
        const circle2 = new google.maps.Circle({
            strokeColor: '#FF0000', // Color del borde
            strokeOpacity: 0.8, // Opacidad del borde
            strokeWeight: 2, // Grosor del borde
            fillColor: '#FF0000', // Color de relleno
            fillOpacity: 0.35, // Opacidad de relleno
            map, // El mapa donde se dibuja el círculo
            center: ubicacion2, // Centro del círculo
            radius: 1000 // Radio del círculo en metros
            });

            const polygon = new google.maps.Polygon({
                paths: polygonCoords, // Array de coordenadas de los vértic
                strokeColor: '#FF0000', // Color del bor
                strokeOpacity: 0.8, // Opacidad del bor
                strokeWeight: 2, // Grosor del bor
                fillColor: '#FF0000', // Color de relle
                fillOpacity: 0.35, // Opacidad de relle
                map // El mapa donde se dibuja el polígo
            });
            var poliline = new google.maps.Polyline({
                path: polylineCoords,
                geodesic: true,
                strokeColor: '#FF0000',
                strokeOpacity: 1.0,
                strokeWeight: 2
            });
            poliline.setMap(map);
}

initMap();
})()
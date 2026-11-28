const particlesConfig = {
  particles: {
    number: {
      value: 6,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: "#ffffff"
    },
    shape: {
      type: "image",
      stroke: {
        width: 0,
        color: "#000"
      },
      image: [
        { src: "https://img.icons8.com/color/96/000000/autocad.png", width: 100, height: 100 },
        { src: "https://damassets.autodesk.net/content/dam/autodesk/www/products/responsive-imagery/responsive-badges-free-trial/2020/civil-3d-2020-badge-150x150.png", width: 100, height: 100 },
        { src: "https://tse4.mm.bing.net/th/id/OIP.CFbTwltxx1WsSVv_gTBVjwHaF7?cb=thfc1falcon2&pid=ImgDet&w=179&h=143&c=7&dpr=1.3&o=7&rm=3", width: 100, height: 100 },
        { src: "https://images.ctfassets.net/v7wr16nrr0mz/gXjWuLEQCIUw3EsGGdw4Z/0abd19700c445b4b1adf5291e29d8c44/robot-structural-analysis-professional-simplified-product-icon.svg", width: 100, height: 100 },
        { src: "https://gdm-catalog-fmapi-prod.imgix.net/ProductLogo/f361f281-6ee1-4167-b713-03a101a4a914.png?&w=3840", width: 100, height: 100 },
        { src: "https://www.sketchupaustralia.com.au/wp-content/uploads/SketchUp-Mark-1200pxl-RGB.png", width: 100, height: 100 },
        { src: "https://www.esri.ca/content/dam/esrisites/en-us/common/icons/product-logos/ArcGIS-Pro.png", width: 100, height: 100 },
        { src: "https://qgis.org/img/logosign.svg", width: 100, height: 100 },
        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK3tguT77dcZHNtAdGCH6IA8ReRpwpd5Nh7DfgdewGcQ&s=10", width: 100, height: 100 },
        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRJ8R7phXRt0nvB_ldvLWwb5c79gNcldUCX7HphNcMbJwfQWtyOwWqk7I&s=10", width: 100, height: 100 },
        { src: "https://19january2017snapshot.epa.gov/sites/production/files/2016-10/swmm.png", width: 100, height: 100 },
        { src: "https://tse4.mm.bing.net/th/id/OIP.s0n6rN3ryQWydclYMhnz_QAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", width: 100, height: 100 },
        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq02kVzn-sf7cXck7pb6f3J1p1pyPqYmL3RyrcrvMy0_6nMSOb5QiZRuo&s=10", width: 100, height: 100 },
        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHnh4RJE_1A7A-5b1gU3HHad_VclibhknAkWTRz-h-HQ&s", width: 100, height: 100 },
        { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDN52eukv60BdzzoBKmi0iSYryx1DIJSiXDfCNcunXABHxRmTarLfdzDGb&s=10", width: 100, height: 100 },
        { src: "https://silentinstallhq.com/wp-content/uploads/2023/01/RETScreen-Expert.jpeg", width: 100, height: 100 },
        { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", width: 100, height: 100 },
        { src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fortran/fortran-original.svg", width: 100, height: 100 }
      ]
    },

    opacity: {
      value: 0.3,
      random: true,
      anim: {
        enable: false,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 160,
      random: false,
      anim: {
        enable: true,
        speed: 10,
        size_min: 40,
        sync: false
      }
    },
    line_linked: {
      enable: false,
      distance: 200,
      color: "#ffffff",
      opacity: 1,
      width: 2
    },
    move: {
      enable: true,
      speed: 8,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: {
        enable: false,
        rotateX: 600,
        rotateY: 1200
      }
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: false,
        mode: "grab"
      },
      onclick: {
        enable: false,
        mode: "push"
      },
      resize: true
    },
    modes: {
      grab: {
        distance: 400,
        line_linked: {
          opacity: 1
        }
      },
      bubble: {
        distance: 400,
        size: 40,
        duration: 2,
        opacity: 8,
        speed: 3
      },
      repulse: {
        distance: 200,
        duration: 0.4
      },
      push: {
        particles_nb: 4
      },
      remove: {
        particles_nb: 2
      }
    }
  },
  retina_detect: true
}

export default particlesConfig
const imageTrack = document.querySelector(".image-track");
const imageBoxes = document.querySelectorAll(".image-box");
const leftArrow = document.querySelector(".carousel-arrow-left");
const rightArrow = document.querySelector(".carousel-arrow-right");

if (imageTrack && imageBoxes.length > 3 && leftArrow && rightArrow) {
  const visibleBoxes = 3;
  let currentBox = 0;

  const getMoveDistance = () => {
    const trackStyles = window.getComputedStyle(imageTrack);
    const gap = parseFloat(trackStyles.gap) || 0;

    return imageBoxes[0].offsetWidth + gap;
  };

  const showBoxes = () => {
    imageTrack.style.transform = `translateX(-${currentBox * getMoveDistance()}px)`;
  };

  rightArrow.addEventListener("click", () => {
    const lastStartBox = imageBoxes.length - visibleBoxes;
    currentBox = currentBox >= lastStartBox ? 0 : currentBox + 1;
    showBoxes();
  });

  leftArrow.addEventListener("click", () => {
    const lastStartBox = imageBoxes.length - visibleBoxes;
    currentBox = currentBox <= 0 ? lastStartBox : currentBox - 1;
    showBoxes();
  });
}

// Put your project image filenames in the image fields below.
const projectSets = {
  posters: [
    { title: "POSTER 01", image: "poster 1.jpg", alt: "Poster project 1" },
    { title: "POSTER 02", image: "poster 2.jpg", alt: "Poster project 2" },
    { title: "POSTER 03", image: "poster 3.jpg", alt: "Poster project 3" },
    { title: "POSTER 04", image: "poster 4.jpg", alt: "Poster project 4" },
    { title: "POSTER 05", image: "poster 5.jpg", alt: "Poster project 5" },
    { title: "POSTER 06", image: "poster 6.jpg", alt: "Poster project 6" },
    { title: "POSTER 07", image: "poster 7.jpg", alt: "Poster project 7" },
  ],
  banners: [
    { title: "BANNER 01", image: "banner 1.jpg", alt: "Banner project 1" },
    { title: "BANNER 02", image: "banner 2.jpg", alt: "Banner project 2" },
    { title: "BANNER 03", image: "banner 3.jpg", alt: "Banner project 3" },
    { title: "BANNER 04", image: "banner 4.jpg", alt: "Banner project 4" },
    { title: "BANNER 05", image: "banner 5.jpg", alt: "Banner project 5" },
    { title: "BANNER 06", image: "banner 6.jpg", alt: "Banner project 6" },
    { title: "BANNER 07", image: "banner 7.jpg", alt: "Banner project 7" },
  ],
  logo: [
    { title: "LOGO 01", image: "logo 1.jpg", alt: "Logo project 1" },
    { title: "LOGO 02", image: "logo 2.jpg", alt: "Logo project 2" },
    { title: "LOGO 03", image: "logo 3.jpg", alt: "Logo project 3" },
    { title: "LOGO 04", image: "logo 4.jpg", alt: "Logo project 4" },
    { title: "LOGO 05", image: "logo 5.jpg", alt: "Logo project 5" },
    { title: "LOGO 06", image: "logo 6.jpg", alt: "Logo project 6" },
    { title: "LOGO 07", image: "logo 7.jpg", alt: "Logo project 7" },
  ],
  photography: [
    { title: "PHOTO 01", image: "photog 1.jpg", alt: "Photography project 1" },
    { title: "PHOTO 02", image: "photog 2.jpg", alt: "Photography project 2" },
    { title: "PHOTO 03", image: "photog 3.jpg", alt: "Photography project 3" },
    { title: "PHOTO 04", image: "photog 4.jpg", alt: "Photography project 4" },
    { title: "PHOTO 05", image: "photog 5.jpg", alt: "Photography project 5" },
    { title: "PHOTO 06", image: "photog 6.jpg", alt: "Photography project 6" },
    { title: "PHOTO 07", image: "photog 7.jpg", alt: "Photography project 7" },
  ],
  websites: [
    { title: "WEBSITE 01", image: "website 1.jpg", alt: "Website project 1", url: "https://dione.batstate-u.edu.ph/student/#/" },
    { title: "WEBSITE 02", image: "website 2.jpg", alt: "Website project 2", url: "https://dione.batstate-u.edu.ph/student/#/" },
    { title: "WEBSITE 03", image: "website 3.jpg", alt: "Website project 3", url: "https://dione.batstate-u.edu.ph/student/#/" },
    { title: "WEBSITE 04", image: "website 4.jpg", alt: "Website project 4", url: "https://dione.batstate-u.edu.ph/student/#/" },
    { title: "WEBSITE 05", image: "website 5.jpg", alt: "Website project 5", url: "https://dione.batstate-u.edu.ph/student/#/" },
    { title: "WEBSITE 06", image: "website 6.jpg", alt: "Website project 6", url: "https://dione.batstate-u.edu.ph/student/#/" },
    { title: "WEBSITE 07", image: "website 7.jpg", alt: "Website project 7", url: "https://dione.batstate-u.edu.ph/student/#/" },
  ],
};

const projectCards = document.querySelectorAll(".project-card");
const projectPills = document.querySelectorAll(".project-pill");
const projectLeftArrow = document.querySelector(".project-arrow-left");
const projectRightArrow = document.querySelector(".project-arrow-right");
const projectCategoryButtons = document.querySelectorAll(".project-categories button");

if (projectCards.length && projectPills.length && projectLeftArrow && projectRightArrow) {
  let currentProject = 0;
  let currentCategory = "posters";

  const renderProjectContent = () => {
    const projects = projectSets[currentCategory];

    projectCards.forEach((card, index) => {
      const project = projects[index];
      card.replaceChildren();
      card.classList.toggle("has-link", Boolean(project.url));

      if (project.image) {
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.alt;

        if (project.url) {
          const link = document.createElement("a");
          link.className = "project-card-link";
          link.href = project.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.append(image);
          card.append(link);
        } else {
          card.append(image);
        }
      } else {
        const placeholder = document.createElement("div");
        const title = document.createElement("span");

        placeholder.className = "project-card-placeholder";
        title.textContent = project.title;
        placeholder.append(title);

        if (project.url) {
          const link = document.createElement("a");
          link.className = "project-card-link";
          link.href = project.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.append(placeholder);
          card.append(link);
        } else {
          card.append(placeholder);
        }
      }
    });
  };

  const updateProjectCarousel = () => {
    const leftProject = (currentProject - 1 + projectCards.length) % projectCards.length;
    const rightProject = (currentProject + 1) % projectCards.length;

    projectCards.forEach((card, index) => {
      card.classList.remove("is-left", "is-active", "is-right");

      if (index === leftProject) {
        card.classList.add("is-left");
      } else if (index === currentProject) {
        card.classList.add("is-active");
      } else if (index === rightProject) {
        card.classList.add("is-right");
      }
    });

    projectPills.forEach((pill, index) => {
      pill.classList.toggle("active", index === currentProject);
    });

    projectCategoryButtons.forEach((button) => {
      const isActive = button.dataset.category === currentCategory;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive.toString());
    });
  };

  projectRightArrow.addEventListener("click", () => {
    currentProject = (currentProject + 1) % projectCards.length;
    updateProjectCarousel();
  });

  projectLeftArrow.addEventListener("click", () => {
    currentProject = (currentProject - 1 + projectCards.length) % projectCards.length;
    updateProjectCarousel();
  });

  projectCategoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentCategory = button.dataset.category;
      currentProject = 0;
      renderProjectContent();
      updateProjectCarousel();
    });
  });

  renderProjectContent();
  updateProjectCarousel();
}

imageBoxes.forEach((imageBox) => {
  imageBox.addEventListener("click", () => {
    imageBox.classList.toggle("is-flipped");
  });
});

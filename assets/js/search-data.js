// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/assets/pdf/CV.pdf";
          },
        },{id: "post-bregman-divergence",
        
          title: "Bregman Divergence",
        
        description: "A brief look at a powerful tool",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/bregman/";
          
        },
      },{id: "post-quaternions",
        
          title: "Quaternions",
        
        description: "A Linear Algebraic Approach to Quaternions",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/quaternions/";
          
        },
      },{id: "post-flow-matching",
        
          title: "Flow Matching",
        
        description: "An Introduction to Flow Matching",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/flows/";
          
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%6F%6A%75%73%61%75%72%61%62%68@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/SaurabhKoju", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/saurabh-koju-7a71aa208", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=zl1ICLIAAAAJ", "_blank");
        },
      },];

import { Component, HostListener, OnInit } from '@angular/core';

interface SkillItem {
  name: string;
  icon: string;
  category: string;
}

interface SoftSkillItem {
  name: string;
  icon: string;
}

interface ProjectItem {
  id: string;
  title: string;
  context: string;
  description: string;
  extraNote?: string;
  coverImage: string;
  images: string[];
  tech: string[];
  githubUrl?: string;
  driveUrl?: string;
  featured?: boolean;
}

@Component({
  selector: 'app-board',
  standalone: false,
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent implements OnInit {
  coreSkills: SkillItem[] = [
    { name: 'PHP', icon: 'fa-brands fa-php', category: 'Backend' },
    { name: 'MySQL', icon: 'fa-solid fa-database', category: 'Database' },
    { name: 'JavaScript & jQuery', icon: 'fa-brands fa-square-js', category: 'Frontend' },
    { name: 'HTML5', icon: 'fa-solid fa-code', category: 'Markup' },
    { name: 'CSS3', icon: 'fa-brands fa-css3-alt', category: 'Styling' }
  ];

  additionalSkills: SkillItem[] = [
    { name: 'Symfony', icon: 'fa-brands fa-symfony', category: 'Framework' },
    { name: 'Laravel', icon: 'fa-brands fa-laravel', category: 'Framework' },
    { name: 'Angular', icon: 'fa-brands fa-angular', category: 'Frontend' },
    { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', category: 'CSS' },
    { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', category: 'CSS' },
    { name: 'Docker', icon: 'fa-brands fa-docker', category: 'DevOps' },
    { name: 'AI-Assisted Dev', icon: 'fa-solid fa-wand-magic-sparkles', category: 'Workflow' },
    { name: 'Linux / Ubuntu', icon: 'fa-brands fa-linux', category: 'OS' },
    { name: 'Git', icon: 'fa-brands fa-git-alt', category: 'VCS' },
    { name: 'GitHub', icon: 'fa-brands fa-github', category: 'VCS' },
    { name: 'OOP', icon: 'fa-solid fa-shapes', category: 'Paradigm' },
    { name: 'MVC', icon: 'fa-solid fa-server', category: 'Pattern' },
    { name: 'Java', icon: 'fa-brands fa-java', category: 'Language' },
    { name: 'MongoDB', icon: 'fa-solid fa-leaf', category: 'NoSQL' },
    { name: 'Jira', icon: 'fa-brands fa-jira', category: 'Tracking' },
    { name: 'Slack', icon: 'fa-brands fa-slack', category: 'Comms' }
  ];

  personalSkills: SoftSkillItem[] = [
    { name: 'Resilience', icon: 'fa-solid fa-hand-fist' },
    { name: 'Social Skills', icon: 'fa-solid fa-user-group' },
    { name: 'Leading', icon: 'fa-solid fa-crown' },
    { name: 'Teamwork', icon: 'fa-solid fa-people-group' },
    { name: 'Communication', icon: 'fa-solid fa-person-chalkboard' },
    { name: 'Problem Solving', icon: 'fa-solid fa-brain' },
    { name: 'Idea Development', icon: 'fa-solid fa-lightbulb' }
  ];

  projects: ProjectItem[] = [
    {
      id: 'mesonSagradaFamilia',
      title: 'Mesón Sagrada Familia',
      context: "Master's Degree Final Project",
      description: 'Restaurant web application with an online menu, ordering flow, table reservations, discount coupons, and an admin panel for dishes and orders.',
      extraNote: 'Built with Laravel, Eloquent ORM, Blade templates, Tailwind CSS, JavaScript, and jQuery for ordering modals.',
      coverImage: 'assets/projects/mesonSagradaFamilia/index1.png',
      images: [
        'assets/projects/mesonSagradaFamilia/index1.png',
        'assets/projects/mesonSagradaFamilia/index2.png',
        'assets/projects/mesonSagradaFamilia/index3.png',
        'assets/projects/mesonSagradaFamilia/index4.png',
        'assets/projects/mesonSagradaFamilia/carta1.png',
        'assets/projects/mesonSagradaFamilia/carta2.png',
        'assets/projects/mesonSagradaFamilia/pedidos1.png',
        'assets/projects/mesonSagradaFamilia/pedidos2.png',
        'assets/projects/mesonSagradaFamilia/pedidos3.png',
        'assets/projects/mesonSagradaFamilia/pedidos4.png',
        'assets/projects/mesonSagradaFamilia/pedidos5.png',
        'assets/projects/mesonSagradaFamilia/pedidos6.png',
        'assets/projects/mesonSagradaFamilia/confirmaPedido.png',
        'assets/projects/mesonSagradaFamilia/mispedidos.png',
        'assets/projects/mesonSagradaFamilia/ReservasUser.png',
        'assets/projects/mesonSagradaFamilia/ReservasAdmin.png',
        'assets/projects/mesonSagradaFamilia/gestionPlatos1.png',
        'assets/projects/mesonSagradaFamilia/gestionPlatos3.png',
        'assets/projects/mesonSagradaFamilia/cupones1.png',
        'assets/projects/mesonSagradaFamilia/cupones2.png',
        'assets/projects/mesonSagradaFamilia/login.png',
        'assets/projects/mesonSagradaFamilia/register.png'
      ],
      tech: ['Laravel', 'Eloquent', 'Tailwind CSS', 'MySQL', 'jQuery'],
      githubUrl: 'https://github.com/raularce-dev/mesonSagradaFamilia',
      driveUrl: 'https://drive.google.com/drive/folders/1GsVDEocpnczaT1QzBy4eKRbom6py7_Vx',
      featured: true
    },
    {
      id: 'yumeanime',
      title: 'Yumeanime',
      context: 'Higher Degree Final Project',
      description: 'Anime directory and community site where users can browse titles, read news, organize custom watchlists, comment, and manage their profile.',
      extraNote: 'Developed over two and a half months as my Web Application Development capstone.',
      coverImage: 'assets/projects/yumeanime/yumeanime.png',
      images: [
        'assets/projects/yumeanime/yumeanime.png',
        'assets/projects/yumeanime/directory.png',
        'assets/projects/yumeanime/dedicated.png',
        'assets/projects/yumeanime/lists.png',
        'assets/projects/yumeanime/listsIn.png',
        'assets/projects/yumeanime/moreListsIn.png',
        'assets/projects/yumeanime/news.png',
        'assets/projects/yumeanime/profile.png',
        'assets/projects/yumeanime/coments.png',
        'assets/projects/yumeanime/register.png'
      ],
      tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
      githubUrl: 'https://github.com/raularce-dev/yumeanime',
      driveUrl: 'https://drive.google.com/drive/folders/1BWD3SQkDNGJBe8H7sOSLmcU0ABqab0ai'
    },
    {
      id: 'awazon',
      title: 'Awazon',
      context: 'Personal Project',
      description: 'Eco-products online store built to learn Symfony, Doctrine DQL, Twig templates, and Bootstrap — with product search, comments, listings, and checkout.',
      coverImage: 'assets/projects/awazon/index.png',
      images: [
        'assets/projects/awazon/index.png',
        'assets/projects/awazon/searcher.png',
        'assets/projects/awazon/item.png',
        'assets/projects/awazon/buy.png',
        'assets/projects/awazon/create.png',
        'assets/projects/awazon/edit.png',
        'assets/projects/awazon/list.png',
        'assets/projects/awazon/coments.png',
        'assets/projects/awazon/image.png',
        'assets/projects/awazon/login.png',
        'assets/projects/awazon/signup.png'
      ],
      tech: ['Symfony', 'Doctrine DQL', 'Twig', 'Bootstrap', 'MySQL'],
      githubUrl: 'https://github.com/raularce-dev/awazon',
      driveUrl: 'https://drive.google.com/drive/folders/1C4mLHzgOJuajIEGK8eMTsFuj78V5_MBW'
    },
    {
      id: 'galor',
      title: 'Galor',
      context: 'Team Project',
      description: 'Collaborative art gallery built with classmates at the end of the superior degree, allowing users to publish artwork, like pieces, and leave comments.',
      coverImage: 'assets/projects/galor/portada.png',
      images: [
        'assets/projects/galor/portada.png',
        'assets/projects/galor/foto.png',
        'assets/projects/galor/registro.png'
      ],
      tech: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
      githubUrl: 'https://github.com/raularce-dev/Galor',
      driveUrl: 'https://drive.google.com/drive/folders/1X3TFlgysqzTJ8QSp4ROV1hAiLEf6bki_'
    },
    {
      id: 'fallon',
      title: 'Fallon Carrington',
      context: 'University Collaboration',
      description: 'Web storefront developed for a friend’s Business Administration and Management end-of-career project, including product catalog and user login.',
      coverImage: 'assets/projects/fallon/fallon.png',
      images: [
        'assets/projects/fallon/fallon.png',
        'assets/projects/fallon/header.png',
        'assets/projects/fallon/products.png',
        'assets/projects/fallon/adicion.png',
        'assets/projects/fallon/login.png',
        'assets/projects/fallon/loginPage.png'
      ],
      tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      driveUrl: 'https://drive.google.com/drive/folders/12F1mPNV-QZ27Ogh6xmQI03lw26HNg4T7'
    }
  ];

  activeProject: ProjectItem | null = null;
  activeImageIndex = 0;

  constructor() { }

  ngOnInit(): void {
  }

  get featuredProject(): ProjectItem | undefined {
    return this.projects.find((p) => p.featured);
  }

  get gridProjects(): ProjectItem[] {
    return this.projects.filter((p) => !p.featured);
  }

  openGallery(project: ProjectItem, startIndex = 0): void {
    this.activeProject = project;
    this.activeImageIndex = startIndex;
  }

  closeGallery(): void {
    this.activeProject = null;
    this.activeImageIndex = 0;
  }

  nextImage(): void {
    if (!this.activeProject) {
      return;
    }
    this.activeImageIndex = (this.activeImageIndex + 1) % this.activeProject.images.length;
  }

  prevImage(): void {
    if (!this.activeProject) {
      return;
    }
    this.activeImageIndex =
      (this.activeImageIndex - 1 + this.activeProject.images.length) % this.activeProject.images.length;
  }

  selectImage(index: number): void {
    this.activeImageIndex = index;
  }

  @HostListener('window:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (!this.activeProject) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeGallery();
    } else if (event.key === 'ArrowRight') {
      this.nextImage();
    } else if (event.key === 'ArrowLeft') {
      this.prevImage();
    }
  }
}

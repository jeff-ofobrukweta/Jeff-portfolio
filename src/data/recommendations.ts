import type { Recommendation } from "../types";

// From LinkedIn. Long recommendations are trimmed at a sentence boundary.
export const recommendations: Recommendation[] = [
  {
    "name": "Ahmad Olapade",
    "photo": "img/rec-ahmad.jpg",
    "url": "https://www.linkedin.com/in/bolajahmad/",
    "role": "Events, Educational, Engineering",
    "relationship": "Worked together at Outliant · May 2024",
    "text": [
      "Jeff is a very passionate and experienced engineer. He's a great sense of collaboration and is always willing to help break through the issues in development or design. He was the domain leader for the African frontend team when I worked at Outliant and he made sure to keep every frontend Dev working with him unblocked.",
      "He's technically gifted and learns very fast."
    ]
  },
  {
    "name": "Damilola Oyeyemi",
    "photo": "img/rec-damilola.jpg",
    "role": "Senior Backend / Software Engineer · Node.js, TypeScript, AWS",
    "relationship": "Reported to Jeff directly · May 2024",
    "text": [
      "I had the privilege of collaborating closely with Jeff on projects such as backofhouse.io, end-to-end quoting system for Energy Service Partners (ESP) to mention a few as well as being college mates. Jeff consistently showcased exceptional technical skills and exemplary leadership qualities.",
      "Jeff's expertise as a senior Frontend Engineer is truly remarkable."
    ]
  },
  {
    "name": "Ayorinde Oluwasina",
    "photo": "img/rec-ayorinde.jpg",
    "url": "https://www.linkedin.com/in/ayoshina",
    "role": "Campaign Manager at Creator Match",
    "relationship": "Reported to Jeff directly · April 2024",
    "text": [
      "Jefferson was a great team lead during the BOH project at Outliant. He was always willing to discuss efficient solutions over a call. He is an asset to any team. Jefferson is a skilled, focused, and excellent professional. It was amazing working with him."
    ]
  },
  {
    "name": "Joy Florentino-Krasnov, MSc.",
    "photo": "img/rec-joy.jpg",
    "url": "https://www.linkedin.com/in/joyflorentinokrasnov/",
    "role": "People Leader · HR Business Partner",
    "relationship": "Senior colleague · April 2024",
    "text": [
      "I highly recommend Spokes for any opportunity. A talented full-stack developer with expertise in React, NodeJS, and more, Spokes tackles complex challenges with creative solutions. He's a natural leader, demonstrated through project ownership and clear communication during his projects.",
      "His dedication to learning and growth ensures he stays on top of industry trends. A valuable asset to any team!"
    ]
  },
  {
    "name": "Victory Nwani",
    "photo": "img/rec-victory.jpg",
    "url": "https://www.linkedin.com/in/victory-nwani/",
    "role": "Software Engineer · React.js, Next.js, Vue.js · Azure & AWS certified",
    "relationship": "Reported to Jeff directly · November 2023",
    "text": [
      "I worked with Jefferson as a front-end engineer for over a year on the BackOfHouse project during my engineering career at Outliant.",
      "Jefferson has a great knack for building sustainable and scalable software."
    ]
  },
  {
    "name": "Maureen Desmond",
    "photo": "img/rec-maureen.jpg",
    "role": "Marketing Project Manager · Marketing Operations",
    "relationship": "Managed Jeff directly · November 2023",
    "text": [
      "I worked on several projects with Jeff where he exhibited great leader skills as a Technical lead. Jeff constantly keeps himself up with the pace at which technical advances are made in the engineering world and admirably shares it with his colleagues. Asides from his wide technical expertise, Jeff is one of the most influential technical lead I've worked with and you could always count on him to take charge."
    ]
  }
];

export const recommendationsUrl =
  "https://www.linkedin.com/in/ofobrukweta-rukevwe-207506136/details/recommendations/";

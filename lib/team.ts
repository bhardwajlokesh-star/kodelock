/**
 * The roster — one source of truth. The about-page team strip renders this,
 * and article bylines look their author up here for a portrait and profile
 * link, so a name or title only ever has to change in one place.
 */

export type TeamMember = {
  name: string;
  role: string;
  img: string;
  linkedin: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Krishna B",
    role: "Founder & CEO",
    img: "/Images/team/krishna-b.png",
    linkedin: "https://www.linkedin.com/in/krishna-b-2668a9387/",
  },
  {
    name: "Gopal Prasad Rao",
    role: "Co-founder",
    img: "/Images/team/gopal-prasad-rao.png",
    linkedin: "https://www.linkedin.com/in/gopal-prasad-rao-15809b200/",
  },
  {
    name: "Harsh Bhatt",
    role: "Managing Director",
    img: "/Images/team/harsh-bhatt.png",
    linkedin: "https://www.linkedin.com/in/harsh-bhatt-bb40861b3/",
  },
  {
    name: "Sakshi Swami",
    role: "Career Advisor",
    img: "/Images/team/sakshi-swami.jpeg",
    linkedin: "https://www.linkedin.com/in/sakshi-swami-b0295b235/",
  },
  {
    name: "Kunjan Bhatt",
    role: "Senior Recruiter",
    img: "/Images/team/kunjan-bhatt.png",
    linkedin: "https://www.linkedin.com/in/kunjan-bhatt-0479761b1/",
  },
  {
    name: "Kunal Sharma",
    role: "Bench Sales Recruiter",
    img: "/Images/team/kunal-sharma.png",
    linkedin: "https://www.linkedin.com/in/kunal-sharma-a71139223/",
  },
  {
    name: "Vaibhav Kumar",
    role: "Bench Sales Recruiter",
    img: "/Images/team/vaibhav-kumar.png",
    linkedin: "https://www.linkedin.com/in/vaibhav-kumar-1ba3b7325/",
  },
  {
    name: "Sumit Rajput",
    role: "Bench Sales Recruiter",
    img: "/Images/team/sumit-rajput.png",
    linkedin: "https://www.linkedin.com/in/sumitrajputmehcanicalenginner/",
  },
];

/** Returns undefined for a byline that isn't on the roster. */
export const getTeamMember = (name: string) => TEAM.find((m) => m.name === name);

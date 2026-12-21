import { Link, useParams } from "react-router-dom";
import { principals } from "@/content/About.json";
import { blogPosts } from "@/lib/data/blog-posts";
import { caseStudies } from "@/lib/data/case-studies";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SEOHead from "@/components/seo/SEOHead";
import { BASE_URL, breadcrumbSchema, personSchema } from "@/lib/seo/schemas";
import NotFound from "./NotFound";

export default function Principal() {
  const { anchor } = useParams();
  const person = principals.find(p => p.anchor === anchor);
  if (!person) return <NotFound />;
  const path = "/about/" + person.anchor;
  const projects = caseStudies.filter(p => person.projects?.includes(p.slug));
  const writing = blogPosts.filter(p => p.author === person.name);
  const profile = personSchema({ name: person.name, jobTitle: person.role, description: person.bio });
  return <>
    <SEOHead title={person.name + ", " + person.role} canonical={path} description={person.homeSummary}
      schema={[
        { "@context": "https://schema.org", "@type": "ProfilePage", url: BASE_URL + path, mainEntity: profile },
        breadcrumbSchema([{ name:"Home", url:"/" }, { name:"About", url:"/about" }, { name:person.name, url:path }]),
      ]} />
    <Breadcrumbs />
    <article className="frame chapter !pt-8">
      <div className="max-w-3xl mx-auto">
        <p className="kicker mb-5">{person.role}</p>
        <h1 className="page-title">{person.name}</h1>
        <p className="font-serif italic my-6 text-xl">{person.credential}</p>
        <p className="description">{person.bio}</p>
        {projects.length > 0 && <>
          <h2 className="!text-3xl mt-12 mb-5">Project experience</h2>
          {projects.map(project => <div key={project.slug} className="border-t border-ink/15 py-5">
            <Link className="font-serif text-xl underline underline-offset-4" to={"/portfolio/" + project.slug}>{project.title}</Link>
            {project.sources?.[0] && <a className="block text-sm mt-3 hover:underline" href={project.sources[0].url}>{project.sources[0].label} ↗</a>}
          </div>)}
        </>}
        {writing.length > 0 && <>
          <h2 className="!text-3xl mt-10 mb-5">Writing</h2>
          {writing.map(post => <Link className="block border-t border-ink/15 py-4 font-serif text-xl hover:underline" key={post.slug} to={"/insights/" + post.slug}>{post.title}</Link>)}
        </>}
        <Link className="text-action mt-10" to="/contact">Contact the firm →</Link>
      </div>
    </article>
  </>;
}

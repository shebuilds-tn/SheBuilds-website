import { Link } from 'react-router'
import BlogCarousel from './BlogCarousel.jsx'
import WriteForUs from './WriteForUs.jsx'
import { POSTS } from './blogsData.js'
import './Blogs.css'

export default function Blogs() {
  return (
    <section aria-labelledby="blogs-heading" className="blogs">
      <div className="blogs__hero">
        <div className="blogs__hero-text">
          <p className="blogs__eyebrow">
            <span aria-hidden="true" className="blogs__eyebrow-badge" />
            Blogs · She Builds · Tamilnadu
          </p>
          <h2 id="blogs-heading" className="blogs__heading">
            Stories from women who build
          </h2>
          <p className="blogs__subtext">Tech, careers, marketing, work-life balance: real stories from women across Tamil Nadu.</p>
        </div>
        <WriteForUs variant="button" />
      </div>

      {POSTS.length === 0 ? (
        // No published stories yet: no grid
        <div className="blogs__empty">
          <h3 className="blogs__empty-text">Blogs will be added soon</h3>
          <p>Our community&rsquo;s first stories are on the way.</p>
        </div>
      ) : (
        <>
          <div className="blogs__latest-head">
            <h3 className="blogs__latest-heading">Latest Articles</h3>
            <Link to="/blogs/all" className="blogs__pill blogs__pill--small">
              View all blogs <span aria-hidden="true">→</span>
            </Link>
          </div>
          <BlogCarousel posts={POSTS} />
        </>
      )}

      <WriteForUs variant="strip" headingLevel={3} />
    </section>
  )
}

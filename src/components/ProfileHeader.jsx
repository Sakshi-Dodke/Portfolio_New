import { Fragment } from "react";
import { resolveAssetUrl } from "../utils/assetUrl";
import { DownloadIcon, LocationIcon, MoonIcon, SocialIcon, SunIcon } from "./Icons";

export default function ProfileHeader({ profile, theme, onToggleTheme }) {
  const isLight = theme === "light";

  return (
    <header id="profile" className="card profile-card" aria-label="Profile header">
      <div className="banner-wrap">
        <img
          className="banner-img"
          src={resolveAssetUrl(profile.bannerImage)}
          alt={profile.bannerAlt || `${profile.name} banner`}
          width="1200"
          height="360"
        />
        <button
          type="button"
          className="theme-toggle"
          aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
          aria-pressed={isLight}
          title="Toggle light/dark theme"
          onClick={onToggleTheme}
        >
          {isLight ? <MoonIcon /> : <SunIcon />}
        </button>
      </div>

      <div className="profile-body">
        <div className="profile-top-row">
          <div className="avatar-wrap">
            <img
              className="avatar-img"
              src={resolveAssetUrl(profile.profileImage)}
              alt={profile.profileAlt || profile.name}
              width="120"
              height="120"
            />
          </div>

          {profile.resumeUrl && (
            <div className="profile-top-actions">
              <a
                className="btn-resume"
                href={resolveAssetUrl(profile.resumeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                <DownloadIcon />
                <span>Resume</span>
              </a>
            </div>
          )}
        </div>

        <div className="profile-identity">
          <div className="name-row">
            <h1 className="profile-name">{profile.name}</h1>
            {profile.handle && <span className="profile-handle">{profile.handle}</span>}
          </div>
          <p className="profile-role">{profile.role}</p>
          <p className="profile-bio">
            {Array.isArray(profile.bio)
              ? profile.bio.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))
              : profile.bio}
          </p>
        </div>

        {profile.socials?.length > 0 && (
          <div className="social-pills" aria-label="Social links">
            {profile.socials
              .filter((s) => s.url)
              .map((social) => (
                <a
                  key={social.label}
                  className="social-pill"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon name={social.icon} />
                  <span>{social.label}</span>
                </a>
              ))}
          </div>
        )}

        <div className="profile-footer-row">
          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-secondary">
              Drop a mail
            </a>
          </div>

          {profile.location && (
            <div className="location-badge" aria-label="Location">
              <LocationIcon />
              <span>{profile.location}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

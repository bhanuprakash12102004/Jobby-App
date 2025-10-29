import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {GoLocation} from 'react-icons/go'
import {BsBriefcase} from 'react-icons/bs'
import Header from '../Header'
import './index.css'

const apiStatusConst = {
  INITIAL: 'INITIAL',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

class JobItemDetails extends Component {
  state = {apiStatus: apiStatusConst.INITIAL, jobDetail: {}}

  componentDidMount() {
    this.getJobDetail()
  }

  getJobDetail = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        apiStatus: apiStatusConst.SUCCESS,
        jobDetail: data,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConst.FAILURE,
      })
    }
  }

  onclickedRetryJob = () => {
    this.getJobDetail()
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        className="image-failure"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>we cannot seem to find the page you are looking for.</p>
      <button
        type="button"
        onClick={this.onclickedRetryJob}
        className="button-profile"
      >
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {jobDetail} = this.state
    const jobDetailState = jobDetail
    const jobDetails = jobDetailState.job_details
    const similarJobs = jobDetailState.similar_jobs

    const updatedJobDetails = {
      companyLogoUrl: jobDetails.company_logo_url,
      companyWebsiteUrl: jobDetails.company_website_url,
      employmentType: jobDetails.employment_type,
      id: jobDetails.id,
      jobDescription: jobDetails.job_description,
      skills: jobDetails.skills.map(skill => ({
        imageUrl: skill.image_url,
        name: skill.name,
      })),
      lifeAtCompany: {
        description: jobDetails.life_at_company.description,
        imageUrl: jobDetails.life_at_company.image_url,
      },
      location: jobDetails.location,
      packagePerAnnum: jobDetails.package_per_annum,
      rating: jobDetails.rating,
      title: jobDetails.title,
    }

    const formattedSimilarJobs = similarJobs.map(job => ({
      companyLogoUrl: job.company_logo_url,
      employmentType: job.employment_type,
      id: job.id,
      jobDescription: job.job_description,
      location: job.location,
      rating: job.rating,
      title: job.title,
    }))

    const {
      companyLogoUrl,
      employmentType,
      jobDescription,
      skills,
      lifeAtCompany,
      location,
      packagePerAnnum,
      rating,
      title,
      companyWebsiteUrl,
    } = updatedJobDetails

    return (
      <div className="job-details-container">
        <div className="job-card">
          <div className="job-header">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="company-logo"
            />
            <div>
              <h1>{title}</h1>
              <p className="rating">
                <FaStar /> {rating}
              </p>
            </div>
          </div>

          <div className="description-section">
            <div className="row-arrange">
              <div className="row-arrange">
                <GoLocation />
                <p>{location}</p>
              </div>
              <div className="row-arrange">
                <BsBriefcase />
                <p>{employmentType}</p>
              </div>
            </div>
            <p>{packagePerAnnum}</p>
          </div>
          <hr />
          <div className="description-section">
            <h1>Description</h1>
            <a href={companyWebsiteUrl} target="_blank" rel="noreferrer">
              Visit
            </a>
          </div>
          <p>{jobDescription}</p>

          <h1>Skills</h1>
          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill.name} className="skill-item">
                <img src={skill.imageUrl} alt={skill.name} />
                <p>{skill.name}</p>
              </li>
            ))}
          </ul>

          <h3>Life at Company</h3>
          <p>{lifeAtCompany.description}</p>
          <img
            src={lifeAtCompany.imageUrl}
            alt="life at company"
            className="life-image"
          />
        </div>

        <h2>Similar Jobs</h2>
        <ul className="similar-jobs">
          {formattedSimilarJobs.map(job => (
            <li key={job.id} className="similar-job-card">
              <img
                src={job.companyLogoUrl}
                alt="similar job company logo"
                className="company-logo"
              />
              <h4>{job.title}</h4>
              <p>
                <FaStar /> {job.rating}
              </p>
              <p>{job.jobDescription}</p>
              <div className="job-meta">
                <p>{job.location}</p> •<p>{job.employmentType}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  renderJobDetail = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConst.INITIAL:
        return this.renderLoader()
      case apiStatusConst.SUCCESS:
        return this.renderSuccessView()
      case apiStatusConst.FAILURE:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <Header />
        {this.renderJobDetail()}
      </div>
    )
  }
}

export default JobItemDetails

import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {IoLocationOutline} from 'react-icons/io5'
import {BsBriefcase, BsSearch} from 'react-icons/bs'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const apiConstants = {
  INITIAL: 'INITIAL',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    searchInput: '',
    profileDetails: {},
    profileApiStatus: apiConstants.INITIAL,
    jobsData: {},
    jobApiStatus: apiConstants.INITIAL,
    selectedEmploymentTypes: [],
    selectedSalaryRange: '',
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobDetails()
  }

  getProfileDetails = async () => {
    const profileApiUrl = 'https://apis.ccbp.in/profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(profileApiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        profileApiStatus: apiConstants.SUCCESS,
        profileDetails: data.profile_details,
      })
    } else {
      this.setState({
        profileApiStatus: apiConstants.FAILURE,
      })
    }
  }

  getJobDetails = async () => {
    const {searchInput, selectedEmploymentTypes, selectedSalaryRange} =
      this.state
    const employmentQuery = selectedEmploymentTypes.join(',')
    const salaryQuery = selectedSalaryRange
    const jobApiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentQuery}&minimum_package=${salaryQuery}&search=${searchInput}`
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(jobApiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      this.setState({
        jobApiStatus: apiConstants.SUCCESS,
        jobsData: data,
      })
    } else {
      this.setState({
        jobApiStatus: apiConstants.FAILURE,
      })
    }
  }

  inputChange = event => {
    const {value} = event.target
    this.setState({searchInput: value}, this.getJobDetails)
  }

  onChangeEmploymentType = event => {
    const {value, checked} = event.target
    this.setState(prevState => {
      let updatedTypes = [...prevState.selectedEmploymentTypes]

      if (checked) {
        updatedTypes.push(value)
      } else {
        updatedTypes = updatedTypes.filter(item => item !== value)
      } //removing the unselected element from the list

      return {selectedEmploymentTypes: updatedTypes}
    }, this.getJobDetails)
  }

  onChangeSalaryRange = event => {
    const {value} = event.target
    this.setState({selectedSalaryRange: value}, this.getJobDetails)
  }

  onclickedProfileRetry = () => {
    this.setState({
      profileApiStatus: apiConstants.INITIAL,
    })
    this.getProfileDetails()
  }

  onclickedRetryJob = () => {
    this.setState({
      jobApiStatus: apiConstants.INITIAL,
    })
    this.getJobDetails()
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderProfileSuccessView = () => {
    const {profileDetails} = this.state
    const updatedData = {
      name: profileDetails.name,
      profileImageUrl: profileDetails.profile_image_url,
      shortBio: profileDetails.short_bio,
    }
    const {name, profileImageUrl, shortBio} = updatedData

    return (
      <div className="profile">
        <img alt="profile" className="profile-img" src={profileImageUrl} />
        <h1 className="name">{name}</h1>
        <p className="bio">{shortBio}</p>
      </div>
    )
  }

  renderProfileFailureView = () => (
    <div className="Failuer-view-container">
      <button
        type="button"
        className="button-profile"
        onClick={this.onclickedProfileRetry}
      >
        Retry
      </button>
    </div>
  )

  renderProfileDetails = () => {
    const {profileApiStatus} = this.state
    switch (profileApiStatus) {
      case apiConstants.SUCCESS:
        return this.renderProfileSuccessView()
      case apiConstants.FAILURE:
        return this.renderProfileFailureView()
      case apiConstants.INITIAL:
        return this.renderLoader()
      default:
        return null
    }
  }

  renderJobFailureView = () => (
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

  renderJobSuccessView = () => {
    const {jobsData} = this.state
    const {jobs = []} = jobsData
    if (jobsData.length === 0) {
      return (
        <div className="jobs-cont">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    }
    const modifiedJobsData = jobs.map(each => ({
      companyLogoUrl: each.company_logo_url,
      employmentType: each.employment_type,
      id: each.id,
      jobDescription: each.job_description,
      location: each.location,
      packagePerAnnum: each.package_per_annum,
      rating: each.rating,
      title: each.title,
    }))

    return (
      <div>
        <ul className="jobs-cont">
          {modifiedJobsData.map(each => {
            const {
              id,
              companyLogoUrl,
              employmentType,
              jobDescription,
              location,
              packagePerAnnum,
              rating,
              title,
            } = each
            return (
              <Link to={`/jobs/${id}`} key={id}>
                <li className="list-item">
                  <div className="row">
                    <img
                      src={companyLogoUrl}
                      alt="company logo"
                      className="company-logo"
                    />

                    <div>
                      <h1>{title}</h1>
                      <p>
                        <FaStar /> {rating}
                      </p>
                    </div>
                  </div>
                  <div className="space-between">
                    <div className="row1">
                      <IoLocationOutline /> <p>{location}</p> <BsBriefcase />{' '}
                      <p>{employmentType}</p>
                    </div>
                    <p>{packagePerAnnum}</p>
                  </div>
                  <hr />
                  <h1 className="desc-heading">Description</h1>
                  <p className="description">{jobDescription}</p>
                </li>
              </Link>
            )
          })}
        </ul>
      </div>
    )
  }

  renderJobDetails = () => {
    const {jobApiStatus} = this.state
    switch (jobApiStatus) {
      case apiConstants.SUCCESS:
        return this.renderJobSuccessView()
      case apiConstants.FAILURE:
        return this.renderJobFailureView()
      case apiConstants.INITIAL:
        return this.renderLoader()
      default:
        return null
    }
  }

  render() {
    const {searchInput} = this.state

    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="profile-container">
            <div className="hide1">
              <input
                value={searchInput}
                className="jobs-search-element"
                type="search"
                placeholder="Search"
                onChange={this.inputChange}
              />
              <button
                onClick={this.getJobDetails}
                type="button"
                data-testid="searchButton"
              >
                <BsSearch className="search-icon-1" />
              </button>
            </div>
            {this.renderProfileDetails()}
            <hr />
            <h1>Type of Employment</h1>
            <ul>
              {employmentTypesList.map(each => {
                const {employmentTypeId, label} = each
                const {selectedEmploymentTypes} = this.state
                return (
                  <li key={employmentTypeId} className="type-employment-item">
                    <input
                      id={employmentTypeId}
                      type="checkbox"
                      value={employmentTypeId}
                      onChange={this.onChangeEmploymentType}
                      checked={selectedEmploymentTypes.includes(
                        employmentTypeId,
                      )}
                    />
                    <label className="label" htmlFor={employmentTypeId}>
                      {label}
                    </label>
                  </li>
                )
              })}
            </ul>
            <h1 className="salary-heading">Salary Range</h1>
            <ul>
              {salaryRangesList.map(each => {
                const {salaryRangeId, label} = each
                const {selectedSalaryRange} = this.state
                return (
                  <li key={salaryRangeId} className="type-employment-item">
                    <input
                      id={salaryRangeId}
                      type="radio"
                      value={salaryRangeId}
                      onChange={this.onChangeSalaryRange}
                      checked={selectedSalaryRange === salaryRangeId}
                    />
                    <label className="label" htmlFor={salaryRangeId}>
                      {label}
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="job-filter-container">
            <div className="hide2">
              <input
                value={searchInput}
                className="jobs-search-element-1"
                type="search"
                placeholder="Search"
                onChange={this.inputChange}
              />
              <button
                onClick={this.getJobDetails}
                type="button"
                data-testid="searchButton"
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobDetails()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs

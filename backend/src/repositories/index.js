// every repository is exported from here, so services import from one place:
//   const { UserRepo, ContactEnquiryRepo } = require("../repositories");
module.exports = {
  SampleUserRepo: require("./sample-user-repo"),
  UserRepo: require("./user-repo"),
  RefreshTokenRepo: require("./refresh-token-repo"),
  ContactEnquiryRepo: require("./contact-enquiry-repo"),
  JobApplicationRepo: require("./job-application-repo"),
  FileRepo: require("./file-repo"),
  ReportDownloadRepo: require("./report-download-repo"),

  // ---- phase 2: content ----
  ContentRepository: require("./content-repo"),
  BlogPostRepo: require("./blog-post-repo"),
  CaseStudyRepo: require("./case-study-repo"),
  JobOpeningRepo: require("./job-opening-repo"),
  GalleryAlbumRepo: require("./gallery-repo").GalleryAlbumRepo,
  GalleryImageRepo: require("./gallery-repo").GalleryImageRepo,
  SamparkIssueRepo: require("./sampark-issue-repo"),
  DocumentGroupRepo: require("./document-repo").DocumentGroupRepo,
  DocumentRepo: require("./document-repo").DocumentRepo,
  SiteImageRepo: require("./site-image-repo"),
};

const chai = require("chai");

const chaiHttp = require("chai-http");

const app = require("../server");

const expect = chai.expect;

chai.use(chaiHttp);

describe("Course API", () => {
  it("should return courses", (done) => {
    chai
      .request(app)

      .get("/api/courses")

      .end((err, res) => {
        expect(res).to.have.status(200);

        done();
      });
  });
});

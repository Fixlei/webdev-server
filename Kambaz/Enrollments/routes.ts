import EnrollmentsDao from "./dao";

export default function EnrollmentRoutes(app) {
  const dao = EnrollmentsDao();

  const getUserId = (req, res) => {
    const { userId } = req.params;
    if (userId !== "current") return userId;
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return null;
    }
    return currentUser._id;
  };

  const enrollUserInCourse = async (req, res) => {
    const userId = getUserId(req, res);
    if (!userId) return;
    const enrollment = await dao.enrollUserInCourse(
      userId,
      req.params.courseId,
    );
    res.json(enrollment);
  };

  const findEnrollmentsForUser = async (req, res) => {
    const userId = getUserId(req, res);
    if (!userId) return;
    const enrollments = await dao.findEnrollmentsForUser(userId);
    res.json(enrollments);
  };

  const unenrollUserFromCourse = async (req, res) => {
    const userId = getUserId(req, res);
    if (!userId) return;
    const status = await dao.unenrollUserFromCourse(
      userId,
      req.params.courseId,
    );
    res.send(status);
  };

  app.get("/api/users/:userId/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
}

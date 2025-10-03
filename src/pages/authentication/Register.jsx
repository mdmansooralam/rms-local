import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Spinner, InputGroup } from "react-bootstrap";
import registerImage from "../../assets/image/women/women3.jpg";
import logo from "../../assets/image/icon/logo.svg";
import google from "../../assets/image/icon/google.svg";
import facebook from "../../assets/image/icon/facebook.svg";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { BsEye, BsEyeSlash } from "react-icons/bs";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("password"), null], "Passwords must match"),
});

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [hiddenPassword, setHiddenPassword] = useState(true);
  const [hiddenConfirm, setHiddenConfirm] = useState(true);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const toggleHiddenPassword = () => {
    setHiddenPassword(!hiddenPassword);
  };

  const toggleHiddenConfirm = () => {
    setHiddenConfirm(!hiddenConfirm);
  };

  const onSubmit = (data) => {
    setLoading(true);
    console.log("Form Data:", data);
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 2000);
  };

  return (
    <Container fluid className="p-5">
      <Row className="align-items-stretch g-0">
        <Col lg={6} className="d-none d-lg-block p-0" style={{ minHeight: "100vh" }}>
          <img
            src={registerImage}
            alt="register"
            className="img-fluid rounded h-100 w-100"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </Col>

        <Col xs={12} md={8} lg={6} className="mx-auto p-8 d-flex flex-column justify-content-center" style={{ minHeight: "100vh" }}>
          <div className="p-5 w-100 d-flex flex-column">
            <div>
              <img src={logo} alt="logo" className="mb-8 img-fluid" />
            </div>

            <h2 className="fs-h1 fw-bold mb-2">Register</h2>
            <p className="text-muted mb-5">
              Enter your username and password to access your account securely. Welcome back to our platform!
            </p>

            <Form onSubmit={handleSubmit(onSubmit)}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  {...register("email")}
                  isInvalid={!!errors.email}
                  placeholder="you@example.com"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={hiddenPassword ? "password" : "text"}
                    {...register("password")}
                    isInvalid={!!errors.password}
                    placeholder="Enter your password"
                    className="border-end-0"
                  />
                  <InputGroup.Text
                    className="bg-white border-start-0"
                    onClick={toggleHiddenPassword}
                    style={{ cursor: "pointer" }}
                    aria-label={hiddenPassword ? "Show password" : "Hide password"}
                  >
                    {hiddenPassword ? <BsEyeSlash /> : <BsEye />}
                  </InputGroup.Text>
                </InputGroup>
                <Form.Control.Feedback type="invalid">
                  {errors.password?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-8">
                <Form.Label>Confirmation Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={hiddenConfirm ? "password" : "text"}
                    {...register("confirmPassword")}
                    isInvalid={!!errors.confirmPassword}
                    placeholder="Confirm your password"
                    className="border-end-0"
                  />
                  <InputGroup.Text
                    className="bg-white border-start-0"
                    onClick={toggleHiddenConfirm}
                    style={{ cursor: "pointer" }}
                    aria-label={hiddenConfirm ? "Show confirm password" : "Hide confirm password"}
                  >
                    {hiddenConfirm ? <BsEyeSlash /> : <BsEye />}
                  </InputGroup.Text>
                </InputGroup>
                <Form.Control.Feedback type="invalid">
                  {errors.confirmPassword?.message}
                </Form.Control.Feedback>
                <div className="text-muted d-block mt-4">
                  • Has at least 8 characters (no space)<br />
                  • Has numbers, letters, and special characters
                </div>
              </Form.Group>

              <Button
                type="submit"
                variant="primary"
                className="rounded-pill w-100 mb-6"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Continue in...
                  </>
                ) : (
                  "Continue"
                )}
              </Button>

              <div className="d-flex align-items-center mb-6">
                <hr className="flex-grow-1" />
                <span className="px-5 fw-medium">Or</span>
                <hr className="flex-grow-1" />
              </div>

              <div className="d-grid gap-2 mb-6">
                <Button variant="light" className="d-flex align-items-center border rounded-pill justify-content-center mb-3">
                  <span className="me-2"><img src={google} alt="Google" /></span>
                  Log in with Google
                </Button>
                <Button variant="light" className="d-flex align-items-center border rounded-pill justify-content-center">
                  <span className="me-2"><img src={facebook} alt="Facebook" /></span>
                  Log in with Facebook
                </Button>
              </div>

              <div className="text-center mb-6">
                <span className="text-muted">Already have an account? </span>
                <a href="/login" className="text-decoration-none">
                  Login
                </a>
              </div>
            </Form>

            <div className="text-center">
              <div className="text-muted">
                By log in, I agree to the{" "}
                <span>
                  <a href="#" className="text-decoration-none">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-decoration-none">
                    Privacy Policy
                  </a>
                </span>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;

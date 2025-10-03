import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Spinner, InputGroup } from "react-bootstrap";
import loginImage from "../../assets/image/women/women1.jpg";
import logo from "../../assets/image/icon/logo.svg";
import google from "../../assets/image/icon/google.svg";
import facebook from "../../assets/image/icon/facebook.svg";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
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
    .max(14, "Password cannot be more than 20 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number"),
});

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [hidden, setHidden] = useState(true);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const toggleHidden = () => {
    setHidden(!hidden);
  };

  const onSubmit = (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 2000);
  };

  return (
    <Container fluid className="p-5">
      <Row className="align-items-stretch">
        <Col className="col-lg-6 col-12 d-none d-lg-block">
          <div className="h-100 overflow-hidden">
            <img
              src={loginImage}
              alt="login"
              className="rounded border-radius h-100 w-100"
              style={{ objectFit: "cover", objectPosition: "center" }}
            />
          </div>
        </Col>

        <Col xs={12} md={8} lg={6} xl={6} className="mx-auto p-8 h-100">
          <div className="p-5 h-100 d-flex flex-column">
            <div>
              <img src={logo} alt="logo" className="mb-8 img-fluid" />
            </div>

            <h2 className="fs-h1 fw-bold mb-2">Welcome Back!</h2>
            <p className="text-muted fs-title mb-8">
              Enter your username and password to access your account securely.
              Welcome back to our platform!
            </p>

            <Form onSubmit={handleSubmit(onSubmit)}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  {...register("email")}
                  isInvalid={!!errors.email}
                  placeholder="ex@kopag.com"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-8">
                <Form.Label>Password</Form.Label>

                <Link to="/forgot-password" className="float-end text-decoration-none">
                  Forgot Password?
                </Link>
                <InputGroup>
                  <Form.Control
                    type={hidden ? "password" : "text"}
                    {...register("password")}
                    isInvalid={!!errors.password}
                    placeholder="Enter your password"
                    className="border-end-0"
                  />
                  <InputGroup.Text
                    id="basic-addon2"
                    className="bg-white border-start-0"
                    onClick={toggleHidden}
                    style={{ cursor: "pointer" }}
                    aria-label={hidden ? "Show password" : "Hide password"}
                  >
                    {hidden ? <BsEyeSlash /> : <BsEye />}
                  </InputGroup.Text>
                </InputGroup>
                <Form.Control.Feedback type="invalid">
                  {errors.password?.message}
                </Form.Control.Feedback>
              </Form.Group>

              <Button
                type="submit"
                variant="primary"
                className="rounded-pill w-100 mb-8 fs-title fw-semibold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Logging in...
                  </>
                ) : (
                  "Log in"
                )}
              </Button>

              <div className="d-flex align-items-center mb-8">
                <hr className="flex-grow-1" />
                <span className="px-5 fw-medium">Or</span>
                <hr className="flex-grow-1" />
              </div>

              <div className="d-grid gap-2 mb-8">
                <Button variant="light" className="d-flex align-items-center border rounded-pill justify-content-center mb-3">
                  <span className="me-2"><img src={google} alt="" /></span>
                  Log in with Google
                </Button>
                <Button variant="light" className="d-flex align-items-center border rounded-pill justify-content-center">
                  <span className="me-2"><img src={facebook} alt="" /></span>
                  Log in with Facebook
                </Button>
              </div>

              <div className="text-center pb-xl-8 mb-xl-8">
                <span className="text-muted">Already have an account? </span>
                <a href="/register" className="text-decoration-none">
                  Register
                </a>
              </div>
            </Form>

            <div className="text-center mt-xl-8 pt-xl-8">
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

export default Login;

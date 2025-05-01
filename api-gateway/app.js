import express from "express";
import httpProxy from "http-proxy";
import Consul from "consul";
import cors from "cors";

const app = express();
app.use(cors());

const proxy = httpProxy.createProxyServer();

app.all("/movie-service", async (req, res) => {
  const consul = new Consul();
  let result = await consul.catalog.service
    .nodes("MovieService")
    .catch((err) => {
      console.log(err);
    });
  const serviceNode = result[0];
  const serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}`;
  proxy.web(req, res, { target: serviceUrl });
});

app.all("/user-service", async (req, res) => {
  const consul = new Consul();
  let result = await consul.catalog.service
    .nodes("UserService")
    .catch((err) => {
      console.log(err);
    });
  const serviceNode = result[0];
  const serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}`;
  console.log(serviceUrl, "serviceUrl");
  proxy.web(req, res, { target: serviceUrl });
});

app.all("/booking-service", async (req, res) => {
  const consul = new Consul();
  let result = await consul.catalog.service
    .nodes("BookingService")
    .catch((err) => {
      console.log(err);
    });
  const serviceNode = result[0];
  const serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}`;
  console.log(serviceUrl, "serviceUrl");
  proxy.web(req, res, { target: serviceUrl });
});

app.all("/payment-service", async (req, res) => {
  const consul = new Consul();
  let result = await consul.catalog.service
    .nodes("PaymentService")
    .catch((err) => {
      console.log(err);
    });
  const serviceNode = result[0];
  const serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}`;
  console.log(serviceUrl, "serviceUrl");
  proxy.web(req, res, { target: serviceUrl });
});

app.all("/notification-service", async (req, res) => {
  const consul = new Consul();
  const result = await consul.catalog.service
    .nodes("NotificationService")
    .catch((err) => {
      console.log("error", err);
    });
  const serviceNode = result[0];
  const serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}`;
  proxy.web(req, res, { target: serviceUrl });
});

app.listen(9000, () => {
  console.log("Server is running on port 9000");
});

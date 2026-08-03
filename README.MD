# NRPro Frontend

The **NRPro Frontend** provides the web interface of the **NRPro** research software platform. Developed with AngularJS, it enables users to submit tandem mass spectra, visualize annotation results, and interact with the NRPro backend through a user-friendly web application.

The frontend is containerized using Docker and is included as a Git submodule of the **NRPro Webapp**, which orchestrates the complete platform (frontend, backend, and database) using Docker Compose.

- **Live application:** https://norine.univ-lille.fr/nrpro/
- **Publication:** https://doi.org/10.1021/acs.analchem.0c03208
- **Main project:** https://github.com/ericart89/nrpro-webapp

## Screenshots

### Spectrum submission

<p align="center">
  <img src="docs/nrpro_form2.png" width="900">
</p>

### Annotation results 

<p align="center">
  <img src="docs/nrpro_dashboard.png" width="900">
</p>


---

## Configuration

Before deploying the application, configure the backend API endpoints in the following files:

```text
src/app/test/testSpectrum-service.js
src/app/form/submit-service.js
src/app/dashboard/results-service.js
src/app/dashboard/singleResult/spectrum/spectrum-service.js
```

> **Note:** `spectrum-service.js` contains **two** API URLs that must be updated.

---

## Deployment

Build the Docker image:

```bash
docker build -t <image-name> .
```

Run the container and expose the frontend on port 8000:

```bash
docker run -p 8000:8000 <image-name>
```

If necessary, modify the frontend/backend ports in the `docker-compose.yml` file before deployment.

---

## Citation

If you use NRPro in your research, please cite:

Ricart, E., Pupin, M., Müller, M., & Lisacek, F.

**Automatic Annotation and Dereplication of Tandem Mass Spectra of Peptidic Natural Products.**

*Analytical Chemistry*, **92**(24), 15862–15871 (2020).

https://doi.org/10.1021/acs.analchem.0c03208

---

## License

Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)

---

## Project status

This repository contains the frontend component of the **NRPro** research software platform developed during my PhD research. It is preserved as the reference implementation accompanying the published work and remains available for reproducibility, reuse, and educational purposes.

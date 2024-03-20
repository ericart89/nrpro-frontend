
# NRPro-frontend

This is the web application version of [NRPro](https://bitbucket.org/sib-pig/rban/src/master/). It was build with
AngularJS and the same project contains a Docker file to facilitate deployment.

The project is a git submodule of [NRPro-webapp](https://bitbucket.org/sib-pig/rban/src/master/) where all the
components of the application can be deployed with docker-compose.

## Before starting
src/app/test/testSpectrum-service.js
src/app/form/submit-service.js
src/app/dashboard/results-service.js

Before deploying the application, please change the API calls accordingly in the following scripts of the code:

```bash
src/app/test/testSpectrum-service.js
src/app/form/submit-service.js
src/app/dashboard/results-service.js
```

## Deployment

Modify the front-end/backend ports in the _docker-compose.yml_ if necessary. Then, run the following commands to
automatically deploy the whole web application:

```bash
sudo docker build -t [IMAGE NAME] .
```
Create the container providing the ports:
```bash
sudo docker run -p 8000:8000 [IMAGE NAME]
```

## Citation

Ricart, E., Pupin, M., Müller, M. et al. Automatic annotation and dereplication of tandem mass spectra of peptidic natural products.
https://pubs.acs.org/doi/10.1021/acs.analchem.0c03208

## License

[Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International Public License](https://creativecommons.org/licenses/by-nc-sa/4.0/)

/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';

    angular.module('dashboard').service('MultiPartForm', MultiPartForm);

    function MultiPartForm() {
        var service = this;
        var fd =new FormData();

        service.setFormData=function (data) {
            for(var key in data){

                if(key=="file"){
                    var i;
                    for(i = 0; i < data[key].length; i++){
                        console.log(data[key][i]);
                        fd.append(key, data[key][i]);
                    }
                }
                fd.append(key, data[key]);

            }

        };

        service.getFormData= function(){
            return fd;
        };
    }
})();
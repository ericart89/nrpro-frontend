/**
 * Created by ericart on 28/02/2017.
 */
(function () {
    'use strict';
    angular.module('dashboard').service('MultiPartForm', MultiPartForm);
    function MultiPartForm() {
        var service = this;
        service.createMultiPartForm=function (data) {
            var fd =new FormData();
            for(var key in data){
                if(key=="file"){
                    var i;
                    for(i = 0; i < data[key].length; i++){
                        fd.append(key, data[key][i]);
                    }
                }
                fd.append(key, data[key]);
            }
            return fd;
        };
    }
})();

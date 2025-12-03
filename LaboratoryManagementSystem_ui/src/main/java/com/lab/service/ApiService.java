package com.lab.service;
public interface ApiService {
    <T> T get(String url, Class<T> responseType);
    <T> T post(String url, Object request, Class<T> responseType);
}
